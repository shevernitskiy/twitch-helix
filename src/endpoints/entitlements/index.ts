import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Entitlements (Drops) API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/entitlements/
 */
export class Entitlements extends Endpoint {
  /**
   * Gets an organization's list of Drops entitlements granted to a game, user, or both.
   *
   * Authorization:
   * 🤖: no scopes (organization member Client ID)
   * 👤: no scopes (organization member Client ID)
   *
   * @see https://dev.twitch.tv/docs/api/reference/entitlements/#get-drops-entitlements
   */
  getDropsEntitlements(params?: {
    /** Entitlement ID or list of IDs (max 100). */
    id?: string | string[];
    /** User ID granted entitlements. */
    user_id?: string;
    /** Game ID that offered entitlements. */
    game_id?: string;
    /** Filter by fulfillment status. */
    fulfillment_status?: "CLAIMED" | "FULFILLED";
    /** Maximum number of entitlements per page (1–1000, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** Entitlement ID. */
      id: string;
      /** Benefit (reward) ID. */
      benefit_id: string;
      /** UTC date and time (RFC3339) when the entitlement was granted. */
      timestamp: string;
      /** ID of the entitled user. */
      user_id: string;
      /** ID of the game the reward belongs to. */
      game_id: string;
      /** Fulfillment status. */
      fulfillment_status: "CLAIMED" | "FULFILLED";
      /** UTC date and time (RFC3339) when the entitlement was last updated. */
      last_updated: string;
    }[];
    pagination?: {
      /** Cursor used to fetch the next page. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/entitlements/drops", params));
  }

  /**
   * Updates the fulfillment status of one or more Drops entitlements.
   *
   * Authorization:
   * 🤖: no scopes (organization member Client ID)
   * 👤: no scopes (organization member Client ID)
   *
   * @see https://dev.twitch.tv/docs/api/reference/entitlements/#update-drops-entitlements
   */
  updateDropsEntitlements(params: {
    /** List of entitlement IDs to update (max 100). */
    entitlement_ids: string[];
    /** Fulfillment status to set. */
    fulfillment_status: "CLAIMED" | "FULFILLED";
  }): Promise<{
    data: {
      /** Update result status for the listed IDs. */
      status: "INVALID_ID" | "NOT_FOUND" | "SUCCESS" | "UNAUTHORIZED" | "UPDATE_FAILED";
      /** Entitlement IDs this status applies to. */
      ids: string[];
    }[];
  }> {
    return this.client.request("PATCH", "/entitlements/drops", params);
  }
}
