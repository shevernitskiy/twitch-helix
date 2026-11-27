import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Analytics API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/analytics/
 */
export class Analytics extends Endpoint {
  /**
   * Gets an analytics report URL for one or more extensions (valid for 5 minutes).
   *
   * Authorization:
   * 👤: `analytics:read:extensions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/analytics/#get-extension-analytics
   */
  getExtensionAnalytics(params?: {
    /** Extension client ID; if omitted, returns reports for all extensions owned by the user. */
    extension_id?: string;
    /** Report type (`"overview_v2"`). */
    type?: "overview_v2";
    /** Reporting window start date (RFC3339). */
    started_at?: string;
    /** Reporting window end date (RFC3339). */
    ended_at?: string;
    /** Maximum number of report URLs per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** Extension ID the report was generated for. */
      extension_id: string;
      /** Report download URL (valid for 5 minutes). */
      URL: string;
      /** Report type. */
      type: string;
      /** Earliest and latest dates included in the report (RFC3339). */
      date_range: {
        started_at: string;
        ended_at: string;
      };
    }[];
    pagination?: {
      /** Cursor used to fetch the next page. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/analytics/extensions", params));
  }

  /**
   * Gets an analytics report URL for one or more games (valid for 5 minutes).
   *
   * Authorization:
   * 👤: `analytics:read:games`
   *
   * @see https://dev.twitch.tv/docs/api/reference/analytics/#get-game-analytics
   */
  getGameAnalytics(params?: {
    /** Numeric game ID; if omitted, returns reports for all games owned by the user. */
    game_id?: string;
    /** Report type (`"overview_v2"`). */
    type?: "overview_v2";
    /** Reporting window start date (RFC3339). */
    started_at?: string;
    /** Reporting window end date (RFC3339). */
    ended_at?: string;
    /** Maximum number of report URLs per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** Game ID the report was generated for. */
      game_id: string;
      /** Report download URL (valid for 5 minutes). */
      URL: string;
      /** Report type. */
      type: string;
      /** Earliest and latest dates included in the report (RFC3339). */
      date_range: {
        started_at: string;
        ended_at: string;
      };
    }[];
    pagination?: {
      /** Cursor used to fetch the next page. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/analytics/games", params));
  }
}
