import type { AppToken, UserToken, ValidateToken } from "../types/api.ts";

/** Refresh preemptively 5s before `expires_at` to absorb clock skew and network latency. */
const EXPIRY_LEEWAY_MS = 5_000;
const DEFAULT_TIMEOUT_MS = 15_000;

/** Minimal Fetch API signature compatible with global `fetch`, Bun, Node, browsers, and test mocks. */
export type FetchLike = (input: string | URL | Request, init?: RequestInit) => Promise<Response>;

/** Configuration options for {@link BaseClient} and {@link Helix}. */
export type BaseClientOptions = {
  /** Twitch application Client ID. */
  clientId: string;
  /**
   * Twitch application Client Secret used for token refresh and app token acquisition.
   * Optional when using a static/externally managed token without automatic refresh.
   */
  clientSecret?: string;
  /**
   * Initial app or user OAuth token. Mutated in place on refresh when the token kind matches.
   * Optional when `clientSecret` is provided — the client will automatically obtain an app token
   * on the first request (or via `client.getAppToken()`).
   *
   * Note on `expires_at`: this field is NOT part of Twitch's OAuth API response — it is added
   * and managed by this library as a Unix timestamp in milliseconds (`Date.now() + expires_in * 1000`)
   * to trigger preemptive refreshes before the token expires:
   * - If `token` is omitted, or `expires_at` is omitted with an empty `access_token` (`""`),
   *   `expires_at` is initialized to `0` so a token is acquired/refreshed before the first request.
   * - If `expires_at` is omitted and `access_token` is non-empty, the client uses the provided
   *   token directly without an upfront refresh and falls back to automatic `401` refresh-and-retry
   *   if `clientSecret` is configured (pass `expires_at: 0` to force an upfront refresh).
   */
  token?: UserToken | AppToken;
  /**
   * Callback invoked whenever the token is refreshed or re-acquired.
   * May return a Promise (awaited before the triggering request proceeds).
   */
  onTokenRefresh?: (token: UserToken | AppToken) => void | Promise<void>;
  /**
   * Observer hook invoked when an error occurs in `request()` or `validateToken()`
   * before the error is rethrown.
   */
  onError?: (error: ApiError | AuthError | Error) => void;
  /** Override base URL for Helix API requests. Defaults to `"https://api.twitch.tv/helix"`. */
  baseUrl?: string;
  /** Override base URL for Twitch OAuth endpoints. Defaults to `"https://id.twitch.tv/oauth2"`. */
  authBaseUrl?: string;
  /** Custom `fetch` implementation. Defaults to `globalThis.fetch`. */
  fetch?: FetchLike;
  timeoutMs?: number;
};

/** Error thrown when OAuth token acquisition, refresh, or validation fails. */
export class AuthError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "AuthError";
  }
}

/** Error thrown when a Twitch Helix API request returns a non-2xx HTTP status. */
export class ApiError extends Error {
  constructor(
    public readonly endpoint: string,
    public readonly status: number,
    message: string,
    public readonly body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

function normalizeBaseUrl(url: string | undefined, fallback: string): string {
  const raw = url ?? fallback;
  return raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

function resolveFetch(customFetch?: FetchLike): FetchLike {
  const fetchImpl = customFetch ?? globalThis.fetch?.bind(globalThis);
  if (!fetchImpl) {
    throw new TypeError("No fetch implementation available. Pass `fetch` or use a runtime with global `fetch`.");
  }
  return fetchImpl;
}

async function requestAppToken(
  fetchFn: FetchLike,
  tokenUrl: string,
  clientId: string,
  clientSecret: string,
  signal?: AbortSignal,
): Promise<{ access_token: string; expires_in: number }> {
  const init: RequestInit = {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body:
      "client_id=" +
      encodeURIComponent(clientId) +
      "&client_secret=" +
      encodeURIComponent(clientSecret) +
      "&grant_type=client_credentials",
  };
  if (signal) init.signal = signal;

  const res = await fetchFn(tokenUrl, init);

  if (!res.ok) {
    throw new AuthError(`AppToken obtain error ${res.status}: ${await res.text()}`, res.status);
  }

  return (await res.json()) as {
    access_token: string;
    expires_in: number;
  };
}

/**
 * Low-level HTTP client for the Twitch Helix API with automatic token refresh,
 * single-flight refresh deduplication, 401 retry, and minimal per-request allocations.
 */
export class BaseClient {
  private readonly baseUrl: string;
  private readonly tokenUrl: string;
  private readonly validateUrl: string;
  private readonly fetchFn: FetchLike;
  private readonly timeoutMs: number;
  private currentToken: UserToken | AppToken;
  private headers: Record<string, string>;
  private jsonHeaders: Record<string, string>;
  private refreshPromise: Promise<UserToken | AppToken> | null = null;
  private refreshKind: "user" | "app" | null = null;

  constructor(private readonly options: BaseClientOptions) {
    this.baseUrl = normalizeBaseUrl(options.baseUrl, "https://api.twitch.tv/helix");

    const authBaseUrl = normalizeBaseUrl(options.authBaseUrl, "https://id.twitch.tv/oauth2");
    this.tokenUrl = authBaseUrl + "/token";
    this.validateUrl = authBaseUrl + "/validate";

    this.fetchFn = resolveFetch(options.fetch);
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

    if (options.token) {
      this.currentToken = options.token;
      if (this.currentToken.expires_at === undefined && this.currentToken.access_token.length === 0) {
        this.currentToken.expires_at = 0;
      }
    } else {
      this.currentToken = {
        access_token: "",
        expires_at: 0,
      };
    }

    const auth = "Bearer " + this.currentToken.access_token;
    this.headers = {
      "Client-Id": options.clientId,
      "Authorization": auth,
    };
    this.jsonHeaders = {
      "Client-Id": options.clientId,
      "Authorization": auth,
      "Content-Type": "application/json",
    };
  }

  /** Current OAuth token object. */
  get token(): UserToken | AppToken {
    return this.currentToken;
  }

  /** Configured Twitch Client ID. */
  get clientId(): string {
    return this.options.clientId;
  }

  /** Configured Twitch Client Secret, if provided. */
  get clientSecret(): string | undefined {
    return this.options.clientSecret;
  }

  /**
   * Executes an authenticated HTTP request against the Twitch Helix API.
   * Preemptively refreshes expired tokens (when `expires_at` is known), deduplicates
   * concurrent refreshes, and retries once on `401` if `clientSecret` is configured.
   *
   * @param method HTTP method (`"GET"`, `"POST"`, `"PATCH"`, `"PUT"`, `"DELETE"`, etc.).
   * @param endpoint Helix endpoint path with leading slash and optional query string.
   * @param body JSON-serializable payload or pre-serialized JSON string.
   * @throws {ApiError} When the API responds with a non-2xx status code.
   * @throws {AuthError} When automatic token acquisition or refresh fails.
   */
  async request<T>(method: string, endpoint: string, body?: unknown): Promise<T> {
    try {
      const expiresAt = this.currentToken.expires_at;
      if (this.refreshPromise !== null || (expiresAt !== undefined && expiresAt - EXPIRY_LEEWAY_MS < Date.now())) {
        await this.refreshToken();
      }

      const url = this.baseUrl + endpoint;
      const hasBody = body !== undefined;
      const serializedBody = hasBody ? (typeof body === "string" ? body : JSON.stringify(body)) : undefined;

      const usedToken = this.currentToken.access_token;
      let res = await this.fetchWithTimeout(
        url,
        hasBody ? { method, headers: this.jsonHeaders, body: serializedBody } : { method, headers: this.headers },
      );

      if (res.status === 401 && this.options.clientSecret) {
        await res.body?.cancel().catch(() => {});

        if (this.currentToken.access_token === usedToken) {
          await this.refreshToken();
        } else if (this.refreshPromise !== null) {
          await this.refreshPromise;
        }

        res = await this.fetchWithTimeout(
          url,
          hasBody ? { method, headers: this.jsonHeaders, body: serializedBody } : { method, headers: this.headers },
        );
      }

      if (!res.ok) {
        const text = await res.text();
        let parsed: unknown = text;
        const trimmed = text.trimStart();
        const firstChar = trimmed.charCodeAt(0);
        if (firstChar === 123 || firstChar === 91) {
          try {
            parsed = JSON.parse(trimmed);
          } catch {
            parsed = text;
          }
        }
        const message =
          res.status === 401 ? `Token expired or invalid: ${text}` : `API request error ${res.status}: ${text}`;
        throw new ApiError(endpoint, res.status, message, parsed);
      }

      if (res.status === 204 || res.status === 205 || res.headers.get("content-length") === "0") {
        return undefined as T;
      }

      const contentType = res.headers.get("content-type") ?? "";
      if (contentType.startsWith("text/")) {
        return (await res.text()) as T;
      }

      return (await res.json()) as T;
    } catch (err) {
      this.options.onError?.(err as ApiError | AuthError | Error);
      throw err;
    }
  }

  /**
   * Refreshes the current token (user refresh flow if a non-empty `refresh_token` is present,
   * otherwise app credentials). Concurrent calls share a single in-flight request.
   *
   * @throws {AuthError} When `clientSecret` is missing or the Twitch OAuth endpoint fails.
   */
  refreshToken(): Promise<UserToken | AppToken> {
    if (this.refreshPromise !== null) {
      return this.refreshPromise;
    }

    return this.isUserToken() ? this.refreshUserToken() : this.getAppToken();
  }

  /**
   * Exchanges the stored `refresh_token` for a new user access token.
   * Concurrent calls share a single in-flight request.
   *
   * @see https://dev.twitch.tv/docs/authentication/refresh-tokens/
   * @throws {AuthError} When no `refresh_token` is available, `clientSecret` is missing, or Twitch returns an error.
   */
  refreshUserToken(): Promise<UserToken> {
    if (this.refreshPromise !== null) {
      if (this.refreshKind === "user") {
        return this.refreshPromise as Promise<UserToken>;
      }
      return this.waitAndRefreshUserToken();
    }
    if (!this.isUserToken()) {
      return Promise.reject(new AuthError("Cannot refresh user token without a refresh_token"));
    }

    this.refreshKind = "user";
    const promise = this.executeRefreshUserToken().finally(() => {
      this.refreshPromise = null;
      this.refreshKind = null;
    });

    this.refreshPromise = promise;
    return promise;
  }

  /**
   * Obtains a new app access token using the `client_credentials` OAuth grant
   * and updates the client's active token. Concurrent calls share a single in-flight request.
   *
   * @see https://dev.twitch.tv/docs/authentication/getting-tokens-oauth/#client-credentials-grant-flow
   * @throws {AuthError} When `clientSecret` is missing or Twitch returns an error.
   */
  getAppToken(): Promise<AppToken> {
    if (this.refreshPromise !== null) {
      if (this.refreshKind === "app") {
        return this.refreshPromise as Promise<AppToken>;
      }
      return this.waitAndGetAppToken();
    }

    this.refreshKind = "app";
    const promise = this.executeGetAppToken().finally(() => {
      this.refreshPromise = null;
      this.refreshKind = null;
    });

    this.refreshPromise = promise;
    return promise;
  }

  /**
   * Validates the current access token against Twitch's OAuth validation endpoint.
   *
   * @see https://dev.twitch.tv/docs/authentication/validate-tokens/
   * @throws {AuthError} When the validation endpoint returns a non-401 HTTP error.
   */
  async validateToken(): Promise<ValidateToken> {
    try {
      const res = await this.fetchWithTimeout(this.validateUrl, {
        headers: {
          Authorization: "OAuth " + this.currentToken.access_token,
        },
      });

      if (res.status === 401) {
        const text = await res.text();
        let message = "invalid access token";
        const trimmed = text.trimStart();
        if (trimmed.charCodeAt(0) === 123) {
          try {
            const parsed = JSON.parse(trimmed) as { message?: string };
            if (parsed.message) {
              message = parsed.message;
            }
          } catch {
            // JSON failed, ignore
          }
        }
        return {
          token: null,
          status: 401,
          message,
        };
      }

      if (!res.ok) {
        throw new AuthError(`Token validation error ${res.status}: ${await res.text()}`, res.status);
      }

      const data = (await res.json()) as {
        client_id: string;
        login?: string;
        scopes: string[] | null;
        expires_in: number;
        user_id?: string;
      };

      return {
        token: data,
        status: res.status,
        message: "",
      };
    } catch (err) {
      this.options.onError?.(err as AuthError | Error);
      throw err;
    }
  }

  private isUserToken(): boolean {
    const token = this.currentToken as Partial<UserToken>;
    return typeof token.refresh_token === "string" && token.refresh_token.length > 0;
  }

  private async waitAndRefreshUserToken(): Promise<UserToken> {
    await this.refreshPromise?.catch(() => {});
    return this.refreshUserToken();
  }

  private async waitAndGetAppToken(): Promise<AppToken> {
    await this.refreshPromise?.catch(() => {});
    return this.getAppToken();
  }

  private async executeRefreshUserToken(): Promise<UserToken> {
    if (!this.options.clientSecret) {
      throw new AuthError("clientSecret is required to refresh a user token");
    }

    const token = this.currentToken as UserToken;
    const res = await this.fetchWithTimeout(this.tokenUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body:
        "client_id=" +
        encodeURIComponent(this.options.clientId) +
        "&client_secret=" +
        encodeURIComponent(this.options.clientSecret) +
        "&grant_type=refresh_token&refresh_token=" +
        encodeURIComponent(token.refresh_token),
    });

    if (!res.ok) {
      throw new AuthError(`UserToken refresh error ${res.status}: ${await res.text()}`, res.status);
    }

    const data = (await res.json()) as {
      access_token: string;
      expires_in: number;
      refresh_token: string;
      scope?: string[];
    };

    token.access_token = data.access_token;
    token.expires_in = data.expires_in;
    token.refresh_token = data.refresh_token;
    if (data.scope) {
      token.scope = data.scope;
    }
    token.expires_at = Date.now() + data.expires_in * 1000;

    this.updateAuthHeaders(data.access_token);

    const refreshResult = this.options.onTokenRefresh?.(token);
    if (refreshResult && typeof (refreshResult as PromiseLike<void>).then === "function") {
      await refreshResult;
    }

    return token;
  }

  private async executeGetAppToken(): Promise<AppToken> {
    if (!this.options.clientSecret) {
      throw new AuthError("clientSecret is required to obtain an app token");
    }

    const data = await requestAppToken(
      this.fetchFn,
      this.tokenUrl,
      this.options.clientId,
      this.options.clientSecret,
      this.createTimeoutSignal(),
    );
    const expiresAt = Date.now() + data.expires_in * 1000;

    if (this.isUserToken()) {
      this.currentToken = {
        access_token: data.access_token,
        expires_in: data.expires_in,
        expires_at: expiresAt,
      };
    } else {
      this.currentToken.access_token = data.access_token;
      this.currentToken.expires_in = data.expires_in;
      this.currentToken.expires_at = expiresAt;
    }

    this.updateAuthHeaders(data.access_token);

    const refreshResult = this.options.onTokenRefresh?.(this.currentToken);
    if (refreshResult && typeof (refreshResult as PromiseLike<void>).then === "function") {
      await refreshResult;
    }

    return this.currentToken as AppToken;
  }

  private createTimeoutSignal(): AbortSignal | undefined {
    return this.timeoutMs > 0 && Number.isFinite(this.timeoutMs) ? AbortSignal.timeout(this.timeoutMs) : undefined;
  }

  private fetchWithTimeout(url: string, init: RequestInit): Promise<Response> {
    const signal = this.createTimeoutSignal();
    return this.fetchFn(url, signal ? { ...init, signal } : init);
  }

  private updateAuthHeaders(accessToken: string): void {
    const auth = "Bearer " + accessToken;
    this.headers = {
      "Client-Id": this.options.clientId,
      "Authorization": auth,
    };
    this.jsonHeaders = {
      "Client-Id": this.options.clientId,
      "Authorization": auth,
      "Content-Type": "application/json",
    };
  }
}
