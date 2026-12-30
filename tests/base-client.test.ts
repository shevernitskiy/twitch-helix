import { describe, expect, it } from "bun:test";

import { buildUrl } from "../src/core/endpoint.ts";
import { ApiError, AuthError, BaseClient, type FetchLike, Helix } from "../src/helix.ts";

describe("buildUrl", () => {
  it("returns path unchanged when params are omitted or empty", () => {
    expect(buildUrl("/users")).toBe("/users");
    expect(buildUrl("/users", {})).toBe("/users");
    expect(buildUrl("/users", { id: undefined, login: [] })).toBe("/users");
  });

  it("serializes scalars, arrays, zero, and false while encoding values", () => {
    expect(
      buildUrl("/streams", {
        user_id: ["123", "456"],
        first: 0,
        mature: false,
        after: "a b&c",
        ignored: undefined,
      }),
    ).toBe("/streams?user_id=123&user_id=456&first=0&mature=false&after=a%20b%26c");
  });
});

describe("BaseClient", () => {
  it("uses custom fetch, omits Content-Type on GET, and sets it on JSON body", async () => {
    const calls: { url: string; init?: RequestInit }[] = [];
    const mockFetch: FetchLike = async (input, init) => {
      calls.push({ url: String(input), init });
      return new Response(JSON.stringify({ data: [] }), { status: 200 });
    };

    const client = new BaseClient({
      clientId: "cid",
      clientSecret: "csec",
      token: { access_token: "tok", expires_at: Date.now() + 60_000 },
      fetch: mockFetch,
    });

    await client.request("GET", "/users");
    await client.request("POST", "/streams/markers", { user_id: "1" });

    expect(calls).toHaveLength(2);
    expect(calls[0]!.url).toBe("https://api.twitch.tv/helix/users");
    expect(calls[0]!.init?.headers).toEqual({
      "Client-Id": "cid",
      "Authorization": "Bearer tok",
    });
    expect(calls[0]!.init?.body).toBeUndefined();

    expect(calls[1]!.url).toBe("https://api.twitch.tv/helix/streams/markers");
    expect(calls[1]!.init?.headers).toEqual({
      "Client-Id": "cid",
      "Authorization": "Bearer tok",
      "Content-Type": "application/json",
    });
    expect(calls[1]!.init?.body).toBe('{"user_id":"1"}');
  });

  it("deduplicates concurrent token refreshes with single-flight promise", async () => {
    let refreshCalls = 0;
    let apiCalls = 0;
    let refreshedCount = 0;

    const mockFetch: FetchLike = async (input, init) => {
      const url = String(input);
      if (url === "https://id.twitch.tv/oauth2/token") {
        refreshCalls++;
        await Bun.sleep(10);
        return new Response(
          JSON.stringify({
            access_token: "new_tok",
            refresh_token: "new_ref",
            expires_in: 3600,
          }),
          { status: 200 },
        );
      }

      apiCalls++;
      expect((init?.headers as Record<string, string>).Authorization).toBe("Bearer new_tok");
      return new Response(JSON.stringify({ data: [apiCalls] }), { status: 200 });
    };

    const client = new BaseClient({
      clientId: "cid",
      clientSecret: "csec",
      token: {
        access_token: "old_tok",
        refresh_token: "old_ref",
        expires_at: 0,
      },
      onTokenRefresh: () => {
        refreshedCount++;
      },
      fetch: mockFetch,
    });

    const results = await Promise.all([
      client.request("GET", "/users"),
      client.request("GET", "/users"),
      client.request("GET", "/users"),
    ]);

    expect(refreshCalls).toBe(1);
    expect(refreshedCount).toBe(1);
    expect(apiCalls).toBe(3);
    expect(results).toHaveLength(3);
  });

  it("throws ApiError with status and parsed body, calling onError without swallowing", async () => {
    const errors: unknown[] = [];
    const mockFetch: FetchLike = async () =>
      new Response(JSON.stringify({ error: "Bad Request", status: 400, message: "invalid" }), {
        status: 400,
      });

    const client = new BaseClient({
      clientId: "cid",
      clientSecret: "csec",
      token: { access_token: "tok", expires_at: Date.now() + 60_000 },
      onError: (err) => errors.push(err),
      fetch: mockFetch,
    });

    let caught: unknown;
    try {
      await client.request("GET", "/users?id=bad");
    } catch (err) {
      caught = err;
    }

    expect(caught).toBeInstanceOf(ApiError);
    const apiErr = caught as ApiError;
    expect(apiErr.status).toBe(400);
    expect(apiErr.endpoint).toBe("/users?id=bad");
    expect(apiErr.body).toEqual({ error: "Bad Request", status: 400, message: "invalid" });
    expect(errors).toEqual([caught]);
  });

  it("returns undefined on 204 No Content and throws AuthError on failed refresh", async () => {
    const client204 = new BaseClient({
      clientId: "cid",
      clientSecret: "csec",
      token: { access_token: "tok", expires_at: Date.now() + 60_000 },
      fetch: async () => new Response(null, { status: 204 }),
    });

    expect(await client204.request<void>("DELETE", "/users/blocks?target_user_id=1")).toBeUndefined();

    const clientAuthFail = new BaseClient({
      clientId: "cid",
      clientSecret: "csec",
      token: { access_token: "tok", expires_at: 0 },
      fetch: async () => new Response("invalid client", { status: 400 }),
    });

    await expect(clientAuthFail.request("GET", "/users")).rejects.toBeInstanceOf(AuthError);
  });

  it("returns text responses without JSON parsing", async () => {
    const calendar = "BEGIN:VCALENDAR\nVERSION:2.0\nEND:VCALENDAR";
    const client = new BaseClient({
      clientId: "cid",
      clientSecret: "csec",
      token: { access_token: "tok", expires_at: Date.now() + 60_000 },
      fetch: async () =>
        new Response(calendar, {
          status: 200,
          headers: { "Content-Type": "text/calendar; charset=utf-8" },
        }),
    });

    expect(await client.request<string>("GET", "/schedule/icalendar")).toBe(calendar);
  });

  it("acquires app token, validates token, and wires Helix with custom fetch", async () => {
    let validateStatus = 200;
    const mockFetch: FetchLike = async (input, init) => {
      const url = String(input);
      if (url === "https://id.twitch.tv/oauth2/token") {
        expect(init?.body).toBe("client_id=cid&client_secret=csec&grant_type=client_credentials");
        return new Response(JSON.stringify({ access_token: "app_tok", expires_in: 3600 }), { status: 200 });
      }
      if (url === "https://id.twitch.tv/oauth2/validate") {
        expect((init?.headers as Record<string, string>).Authorization).toBe("OAuth app_tok");
        return validateStatus === 200
          ? new Response(JSON.stringify({ client_id: "cid", scopes: null, expires_in: 3600 }), { status: 200 })
          : new Response(JSON.stringify({ status: 401, message: "invalid access token" }), { status: 401 });
      }
      return new Response(JSON.stringify({ data: [{ id: "42" }] }), { status: 200 });
    };

    const api = new Helix({
      clientId: "cid",
      clientSecret: "csec",
      token: { access_token: "" },
      fetch: mockFetch,
    });

    expect("tags" in api).toBe(false);

    const res = await api.users.getUsers({ id: "42" });
    expect(res.data[0]?.id).toBe("42");

    const ok = await api.base.validateToken();
    expect(ok.status).toBe(200);
    expect(ok.token?.client_id).toBe("cid");

    validateStatus = 401;
    const invalid = await api.base.validateToken();
    expect(invalid).toEqual({ token: null, status: 401, message: "invalid access token" });
  });

  it("applies AbortSignal timeout by default and allows disabling via timeoutMs", async () => {
    const signals: (AbortSignal | null | undefined)[] = [];
    const mockFetch: FetchLike = async (_input, init) => {
      signals.push(init?.signal);
      return new Response(JSON.stringify({ data: [] }), { status: 200 });
    };

    const withDefault = new BaseClient({
      clientId: "cid",
      token: { access_token: "tok", expires_at: Date.now() + 60_000 },
      fetch: mockFetch,
    });
    await withDefault.request("GET", "/users");
    expect(signals[0]).toBeInstanceOf(AbortSignal);

    const disabled = new BaseClient({
      clientId: "cid",
      token: { access_token: "tok", expires_at: Date.now() + 60_000 },
      fetch: mockFetch,
      timeoutMs: 0,
    });
    await disabled.request("GET", "/users");
    expect(signals[1]).toBeUndefined();

    const fastTimeout = new BaseClient({
      clientId: "cid",
      token: { access_token: "tok", expires_at: Date.now() + 60_000 },
      timeoutMs: 25,
      fetch: (_input, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
        }),
    });
    await expect(fastTimeout.request("GET", "/users")).rejects.toThrow();
  });
});
