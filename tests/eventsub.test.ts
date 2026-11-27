import { describe, expect, it } from "bun:test";

import { BaseClient, type FetchLike } from "../src/core/base-client.ts";
import { Eventsub, type SubscriptionArgs, type SubscriptionType } from "../src/endpoints/eventsub/index.ts";

function createTestEventsub() {
  const requests: { method: string; url: string; body?: string }[] = [];
  const mockFetch: FetchLike = async (input, init) => {
    const method = init?.method ?? "GET";
    requests.push({
      method,
      url: String(input),
      body: typeof init?.body === "string" ? init.body : undefined,
    });
    if (method === "DELETE") {
      return new Response(null, { status: 204 });
    }
    return new Response(JSON.stringify({ data: [], total: 0, total_cost: 0, max_total_cost: 10000, pagination: {} }), {
      status: 200,
    });
  };

  const base = new BaseClient({
    clientId: "cid",
    clientSecret: "csec",
    token: { access_token: "tok", expires_at: Date.now() + 60_000 },
    fetch: mockFetch,
  });

  return {
    requests,
    eventsub: new Eventsub(base),
  };
}

describe("Eventsub endpoint", () => {
  it("builds requests for getSubscriptions", async () => {
    const { requests, eventsub } = createTestEventsub();

    await eventsub.getSubscriptions();
    await eventsub.getSubscriptions({ status: "enabled", after: "cur" });
    await eventsub.getSubscriptions({
      type: "channel.chat.message",
      user_id: "10",
      subscription_id: "sub-1",
      conduit_id: "cond-1",
    });

    expect(requests).toEqual([
      { method: "GET", url: "https://api.twitch.tv/helix/eventsub/subscriptions", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions?status=enabled&after=cur",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions?type=channel.chat.message&user_id=10&subscription_id=sub-1&conduit_id=cond-1",
        body: undefined,
      },
    ]);
  });

  it("builds requests for deleteSubscription and deleteSubscriptions", async () => {
    const { requests, eventsub } = createTestEventsub();

    await eventsub.deleteSubscription("sub-1");
    await eventsub.deleteSubscription("a b");
    await eventsub.deleteSubscriptions([]);
    await eventsub.deleteSubscriptions(["s1"]);
    await eventsub.deleteSubscriptions(["s2", "s3"]);

    expect(requests).toEqual([
      { method: "DELETE", url: "https://api.twitch.tv/helix/eventsub/subscriptions?id=sub-1", body: undefined },
      { method: "DELETE", url: "https://api.twitch.tv/helix/eventsub/subscriptions?id=a%20b", body: undefined },
      { method: "DELETE", url: "https://api.twitch.tv/helix/eventsub/subscriptions?id=s1", body: undefined },
      { method: "DELETE", url: "https://api.twitch.tv/helix/eventsub/subscriptions?id=s2", body: undefined },
      { method: "DELETE", url: "https://api.twitch.tv/helix/eventsub/subscriptions?id=s3", body: undefined },
    ]);
  });

  it("builds requests for all createSubscription transports", async () => {
    const { requests, eventsub } = createTestEventsub();

    await eventsub.createSubscription.websocket("ws-1", "channel.update", "1");
    await eventsub.createSubscription.webhook("https://example.com/cb", "my-secret-123", "stream.online", "1");
    await eventsub.createSubscription.conduit("cond-1", "channel.follow", "1", "2");
    await eventsub.createSubscription.custom({
      type: "custom.event",
      version: "1",
      condition: { broadcaster_user_id: "1" },
      transport: { method: "conduit", conduit_id: "cond-1" },
      is_batching_enabled: false,
    });

    expect(requests).toEqual([
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.update","version":"2","condition":{"broadcaster_user_id":"1"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"stream.online","version":"1","condition":{"broadcaster_user_id":"1"},"transport":{"method":"webhook","callback":"https://example.com/cb","secret":"my-secret-123"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.follow","version":"2","condition":{"broadcaster_user_id":"1","moderator_user_id":"2"},"transport":{"method":"conduit","conduit_id":"cond-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"custom.event","version":"1","condition":{"broadcaster_user_id":"1"},"transport":{"method":"conduit","conduit_id":"cond-1"},"is_batching_enabled":false}',
      },
    ]);
  });

  it("builds payloads for all subscription condition builders", async () => {
    const { requests, eventsub } = createTestEventsub();

    // chatSub, userSub, clientSub
    await eventsub.createSubscription.websocket("ws-1", "channel.chat.message", "1", "2");
    await eventsub.createSubscription.websocket("ws-1", "user.whisper.message", "u-1");
    await eventsub.createSubscription.webhook(
      "https://example.com/cb",
      "secret1234",
      "user.authorization.revoke",
      "cid-1",
    );

    // rewardSub (optional reward_id)
    await eventsub.createSubscription.websocket("ws-1", "channel.channel_points_custom_reward_redemption.add", "1");
    await eventsub.createSubscription.websocket(
      "ws-1",
      "channel.channel_points_custom_reward_redemption.add",
      "1",
      "rew-1",
    );

    // channel.raid (from / to)
    await eventsub.createSubscription.websocket("ws-1", "channel.raid", { from_broadcaster_user_id: "1" });
    await eventsub.createSubscription.websocket("ws-1", "channel.raid", { to_broadcaster_user_id: "2" });

    // conduit.shard.disabled (optional conduit_id)
    await eventsub.createSubscription.webhook(
      "https://example.com/cb",
      "secret1234",
      "conduit.shard.disabled",
      "cid-1",
    );
    await eventsub.createSubscription.webhook(
      "https://example.com/cb",
      "secret1234",
      "conduit.shard.disabled",
      "cid-1",
      "cond-1",
    );

    // drop.entitlement.grant (optional category_id / campaign_id + forced batching)
    await eventsub.createSubscription.conduit("cond-1", "drop.entitlement.grant", "org-1");
    await eventsub.createSubscription.conduit("cond-1", "drop.entitlement.grant", "org-1", undefined, "camp-1");
    await eventsub.createSubscription.conduit("cond-1", "drop.entitlement.grant", "org-1", "cat-1", "camp-1");

    // extension, v2, beta
    await eventsub.createSubscription.webhook(
      "https://example.com/cb",
      "secret1234",
      "extension.bits_transaction.create",
      "ext-1",
    );
    await eventsub.createSubscription.websocket("ws-1", "channel.hype_train.begin", "b-1");
    await eventsub.createSubscription.websocket("ws-1", "channel.guest_star_session.begin", "b-1", "m-1");

    expect(requests).toEqual([
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.chat.message","version":"1","condition":{"broadcaster_user_id":"1","user_id":"2"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"user.whisper.message","version":"1","condition":{"user_id":"u-1"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"user.authorization.revoke","version":"1","condition":{"client_id":"cid-1"},"transport":{"method":"webhook","callback":"https://example.com/cb","secret":"secret1234"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.channel_points_custom_reward_redemption.add","version":"1","condition":{"broadcaster_user_id":"1"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.channel_points_custom_reward_redemption.add","version":"1","condition":{"broadcaster_user_id":"1","reward_id":"rew-1"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.raid","version":"1","condition":{"from_broadcaster_user_id":"1"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.raid","version":"1","condition":{"to_broadcaster_user_id":"2"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"conduit.shard.disabled","version":"1","condition":{"client_id":"cid-1"},"transport":{"method":"webhook","callback":"https://example.com/cb","secret":"secret1234"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"conduit.shard.disabled","version":"1","condition":{"client_id":"cid-1","conduit_id":"cond-1"},"transport":{"method":"webhook","callback":"https://example.com/cb","secret":"secret1234"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"drop.entitlement.grant","version":"1","condition":{"organization_id":"org-1"},"is_batching_enabled":true,"transport":{"method":"conduit","conduit_id":"cond-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"drop.entitlement.grant","version":"1","condition":{"organization_id":"org-1","campaign_id":"camp-1"},"is_batching_enabled":true,"transport":{"method":"conduit","conduit_id":"cond-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"drop.entitlement.grant","version":"1","condition":{"organization_id":"org-1","category_id":"cat-1","campaign_id":"camp-1"},"is_batching_enabled":true,"transport":{"method":"conduit","conduit_id":"cond-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"extension.bits_transaction.create","version":"1","condition":{"extension_client_id":"ext-1"},"transport":{"method":"webhook","callback":"https://example.com/cb","secret":"secret1234"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.hype_train.begin","version":"2","condition":{"broadcaster_user_id":"b-1"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.guest_star_session.begin","version":"beta","condition":{"broadcaster_user_id":"b-1","moderator_user_id":"m-1"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
    ]);
  });

  it("throws TypeError for unknown or prototype subscription types at runtime", () => {
    const { requests, eventsub } = createTestEventsub();

    expect(() => eventsub.createSubscription.websocket("ws-1", "unknown.event" as SubscriptionType, "1")).toThrow(
      TypeError,
    );
    expect(() => eventsub.createSubscription.websocket("ws-1", "toString" as SubscriptionType, "1")).toThrow(TypeError);

    expect(requests).toEqual([]);
  });

  it("preserves SubscriptionArgs tuple typing", async () => {
    const { requests, eventsub } = createTestEventsub();
    const args: SubscriptionArgs<"channel.chat.message"> = ["b-1", "u-1"];

    await eventsub.createSubscription.websocket("ws-1", "channel.chat.message", ...args);

    expect(requests).toEqual([
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/subscriptions",
        body: '{"type":"channel.chat.message","version":"1","condition":{"broadcaster_user_id":"b-1","user_id":"u-1"},"transport":{"method":"websocket","session_id":"ws-1"}}',
      },
    ]);
  });
});
