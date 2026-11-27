import { type BaseClient } from "./base-client.ts";

export type QueryScalar = string | number | boolean;
export type QueryValue = QueryScalar | readonly (string | number)[] | undefined;

/**
 * Appends URL-encoded query parameters to an endpoint path without `URLSearchParams` overhead.
 * Skips `undefined` values and empty arrays; preserves `0` and `false`.
 */
export function buildUrl(path: string, params?: Record<string, QueryValue>): string {
  if (!params) return path;

  let qs = "";
  for (const key in params) {
    const val = params[key];
    if (val === undefined) continue;

    if (Array.isArray(val)) {
      for (let i = 0; i < val.length; i++) {
        qs += (qs.length === 0 ? "?" : "&") + key + "=" + encodeURIComponent(val[i]!);
      }
    } else {
      qs += (qs.length === 0 ? "?" : "&") + key + "=" + encodeURIComponent(val as QueryScalar);
    }
  }

  return qs.length === 0 ? path : path + qs;
}

/** Base class for Twitch Helix API resource namespaces. */
export class Endpoint {
  constructor(protected readonly client: BaseClient) {}
}
