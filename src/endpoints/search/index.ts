import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Search API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/search/
 */
export class Search extends Endpoint {
  /**
   * Gets the games or categories that match the specified search query.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/search/#search-categories
   */
  searchCategories(params: {
    /** Search query string. */
    query: string;
    /** Maximum number of items per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** URL to the game or category box art image. */
      box_art_url: string;
      /** Name of the game or category. */
      name: string;
      /** Unique ID of the game or category. */
      id: string;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/search/categories", params));
  }

  /**
   * Gets the channels that match the specified query and have streamed within the past 6 months.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/search/#search-channels
   */
  searchChannels(params: {
    /** Search query string. */
    query: string;
    /** Whether to return only currently live channels (default `false`). */
    live_only?: boolean;
    /** Maximum number of items per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** ISO 639-1 two-letter language code or `"other"`. */
      broadcaster_language: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The broadcaster's display name. */
      display_name: string;
      /** ID of the game currently or last played. */
      game_id: string;
      /** Name of the game currently or last played. */
      game_name: string;
      /** Broadcaster ID. */
      id: string;
      /** Whether the broadcaster is currently streaming live. */
      is_live: boolean;
      /**
       * Legacy tag IDs.
       * @deprecated Use `tags` instead; returns an empty array.
       */
      tag_ids: string[];
      /** Tags applied to the channel. */
      tags: string[];
      /** URL to a thumbnail of the broadcaster's profile image. */
      thumbnail_url: string;
      /** Stream title (empty string if unset). */
      title: string;
      /** UTC date and time (RFC3339) when the stream started, or `""` if offline. */
      started_at: string;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/search/channels", params));
  }
}
