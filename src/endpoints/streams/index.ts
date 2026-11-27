import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Streams API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/streams/
 */
export class Streams extends Endpoint {
  /**
   * Gets a list of all streams, ordered in descending order by viewer count.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/streams/#get-streams
   */
  getStreams(params?: {
    /** User ID or list of user IDs used to filter live streams (max 100). */
    user_id?: string | string[];
    /** User login name or list of login names used to filter live streams (max 100). */
    user_login?: string | string[];
    /** Game (category) ID or list of IDs used to filter streams (max 100). */
    game_id?: string | string[];
    /** Stream type filter (`"all"` or `"live"`, default `"all"`). */
    type?: "all" | "live";
    /** ISO 639-1 two-letter language code (or `"other"`) or list of codes (max 100). */
    language?: string | string[];
    /** Maximum number of items per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the previous page of results. */
    before?: string;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** An ID that identifies the stream. */
      id: string;
      /** The ID of the user that's broadcasting the stream. */
      user_id: string;
      /** The user's login name. */
      user_login: string;
      /** The user's display name. */
      user_name: string;
      /** The ID of the category or game being streamed, or empty string if unset. */
      game_id: string;
      /** The name of the category or game being streamed, or empty string if unset. */
      game_name: string;
      /** The type of stream (`"live"`, or `""` on error). */
      type: "live" | "";
      /** The stream's title, or empty string if unset. */
      title: string;
      /** The tags applied to the stream, or `null` if none. */
      tags: string[] | null;
      /** The number of users watching the stream. */
      viewer_count: number;
      /** UTC date and time (RFC3339) when the broadcast began. */
      started_at: string;
      /** ISO 639-1 two-letter language code or `"other"`. */
      language: string;
      /** URL to a frame thumbnail containing `{width}x{height}` placeholders. */
      thumbnail_url: string;
      /**
       * Legacy tag IDs.
       * @deprecated Use `tags` instead; returns an empty array.
       */
      tag_ids: string[];
      /**
       * Whether the stream is meant for mature audiences.
       * @deprecated Deprecated by Twitch; always returns `false`.
       */
      is_mature: boolean;
    }[];
    pagination: {
      /** Cursor used to fetch the next or previous page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/streams", params));
  }

  /**
   * Gets the list of broadcasters that the specified user follows and that are currently streaming live.
   *
   * Authorization:
   * 👤: `user:read:follows`
   *
   * @see https://dev.twitch.tv/docs/api/reference/streams/#get-followed-streams
   */
  getFollowedStreams(params: {
    /** The ID of the user whose followed live streams to retrieve (must match the access token user). */
    user_id: string;
    /** Maximum number of items per page (1–100, default 100). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** An ID that identifies the stream. */
      id: string;
      /** The ID of the user that's broadcasting the stream. */
      user_id: string;
      /** The user's login name. */
      user_login: string;
      /** The user's display name. */
      user_name: string;
      /** The ID of the category or game being played. */
      game_id: string;
      /** The name of the category or game being played. */
      game_name: string;
      /** The type of stream (`"live"`, or `""` on error). */
      type: "live" | "";
      /** The stream's title, or empty string if unset. */
      title: string;
      /** The number of users watching the stream. */
      viewer_count: number;
      /** UTC date and time (RFC3339) when the broadcast began. */
      started_at: string;
      /** ISO 639-1 two-letter language code or `"other"`. */
      language: string;
      /** URL to a frame thumbnail containing `{width}x{height}` placeholders. */
      thumbnail_url: string;
      /**
       * Legacy tag IDs.
       * @deprecated Use `tags` instead; returns an empty array.
       */
      tag_ids: string[];
      /** The tags applied to the stream, or `null` if none. */
      tags: string[] | null;
      /**
       * Whether the stream is meant for mature audiences.
       * @deprecated Deprecated by Twitch; always returns `false`.
       */
      is_mature: boolean;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/streams/followed", params));
  }

  /**
   * Gets the channel's stream key.
   *
   * Authorization:
   * 👤: `channel:read:stream_key`
   *
   * @see https://dev.twitch.tv/docs/api/reference/streams/#get-stream-key
   * @param broadcaster_id The ID of the broadcaster whose stream key to retrieve (must match token user).
   */
  getStreamKey(broadcaster_id: string): Promise<{
    data: {
      /** The channel's stream key. */
      stream_key: string;
    }[];
  }> {
    return this.client.request("GET", "/streams/key?broadcaster_id=" + encodeURIComponent(broadcaster_id));
  }

  /**
   * Gets a list of markers from the user's most recent stream or from the specified VOD/video.
   * Specify either `user_id` or `video_id` (mutually exclusive).
   *
   * Authorization:
   * 👤: `user:read:broadcast` or `channel:manage:broadcast`
   *
   * @see https://dev.twitch.tv/docs/api/reference/streams/#get-stream-markers
   */
  getStreamMarkers(
    params: (
      | {
          /** User ID whose most recent archive stream markers to retrieve. Mutually exclusive with `video_id`. */
          user_id: string;
          video_id?: never;
        }
      | {
          /** VOD/video ID whose markers to retrieve. Mutually exclusive with `user_id`. */
          video_id: string;
          user_id?: never;
        }
    ) & {
      /** Maximum number of items per page (1–100, default 20). */
      first?: number;
      /** Cursor used to get the next page of results. */
      after?: string;
    },
  ): Promise<{
    data: {
      /** The ID of the user that created the marker. */
      user_id: string;
      /** The user's display name. */
      user_name: string;
      /** The user's login name. */
      user_login: string;
      /** Videos that contain markers. */
      videos: {
        /** An ID that identifies this video. */
        video_id: string;
        /** List of markers in ascending order by `position_seconds`. */
        markers: {
          /** An ID that identifies this marker. */
          id: string;
          /** UTC date and time (RFC3339) when the marker was created. */
          created_at: string;
          /** Description of the marker (empty string if omitted). */
          description: string;
          /** Relative offset in seconds from the beginning of the stream. */
          position_seconds: number;
          /** URL that opens the video in Twitch Highlighter. */
          URL: string;
        }[];
      }[];
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/streams/markers", params));
  }

  /**
   * Adds a marker to a live stream.
   *
   * Authorization:
   * 👤: `channel:manage:broadcast` or `user:edit:broadcast`
   *
   * @see https://dev.twitch.tv/docs/api/reference/streams/#create-stream-marker
   */
  createStreamMarker(params: {
    /** The ID of the broadcaster that's streaming content. */
    user_id: string;
    /** Short description of the marker (maximum 140 characters). */
    description?: string;
  }): Promise<{
    data: {
      /** An ID that identifies this marker. */
      id: string;
      /** UTC date and time (RFC3339) when the marker was created. */
      created_at: string;
      /** Relative offset in seconds from the beginning of the stream. */
      position_seconds: number;
      /** Description of the marker. */
      description: string;
    }[];
  }> {
    return this.client.request("POST", "/streams/markers", params);
  }
}
