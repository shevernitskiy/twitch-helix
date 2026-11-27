import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Games API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/games/
 */
export class Games extends Endpoint {
  /**
   * Gets information about specified categories or games by ID, exact name, or IGDB ID.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/games/#get-games
   */
  getGames(params: {
    /** Category or game ID(s) to look up (maximum 100). */
    id?: string | string[];
    /** Exact category or game name(s) to look up (maximum 100). */
    name?: string | string[];
    /** IGDB game ID(s) to look up (maximum 100). */
    igdb_id?: string | string[];
  }): Promise<{
    data: {
      /** An ID that identifies the category or game. */
      id: string;
      /** The category's or game's name. */
      name: string;
      /** URL to box art containing `{width}x{height}` placeholders. */
      box_art_url: string;
      /** IGDB ID for this game, or `""` if unavailable. */
      igdb_id: string;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/games", params));
  }

  /**
   * Gets information about all broadcasts on Twitch sorted by viewer count (most popular first).
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/games/#get-top-games
   */
  getTopGames(params?: {
    /** Maximum number of items per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** An ID that identifies the category or game. */
      id: string;
      /** The category's or game's name. */
      name: string;
      /** URL to box art containing `{width}x{height}` placeholders. */
      box_art_url: string;
      /** IGDB ID for this game, or `""` if unavailable. */
      igdb_id: string;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/games/top", params));
  }
}
