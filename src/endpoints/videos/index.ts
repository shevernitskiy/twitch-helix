import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Videos API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/videos/
 */
export class Videos extends Endpoint {
  /**
   * Gets information about one or more published videos.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/videos/#get-videos
   */
  getVideos(
    params:
      | {
          /** A list of IDs that identify the videos to get (maximum 100). */
          id: string | string[];
          /** The ID of the user whose videos to get; unavailable when `id` is specified. */
          user_id?: never;
          /** The category or game ID whose videos to get; unavailable when `id` is specified. */
          game_id?: never;
          /** Filters videos by the owner's broadcast language; unavailable when `id` is specified. */
          language?: never;
          /** Filters videos by when they were created; unavailable when `id` is specified. */
          period?: never;
          /** The order in which to sort the returned videos; unavailable when `id` is specified. */
          sort?: never;
          /** Filters videos by their type; unavailable when `id` is specified. */
          type?: never;
          /** The maximum number of items to return per page (1–100, default 20); unavailable when `id` is specified. */
          first?: never;
          /** The cursor used to get the next page of results; unavailable when `id` is specified. */
          after?: never;
          /** The cursor used to get the previous page of results; unavailable when `id` is specified. */
          before?: never;
        }
      | ({
          /** A list of IDs that identify the videos to get; unavailable when `user_id` is specified. */
          id?: never;
          /** The ID of the user whose list of videos to get. */
          user_id: string;
          /** The category or game ID whose videos to get; unavailable when `user_id` is specified. */
          game_id?: never;
          /** Filters videos by the owner's broadcast language. */
          language?: string;
          /** Filters videos by when they were created. */
          period?: "all" | "day" | "month" | "week";
          /** The order in which to sort the returned videos. */
          sort?: "time" | "trending" | "views";
          /** Filters videos by their type. */
          type?: "all" | "archive" | "highlight" | "upload";
          /** The maximum number of items to return per page (1–100, default 20). */
          first?: number;
        } & (
          | {
              /** The cursor used to get the next page of results. */
              after?: string;
              /** The cursor used to get the previous page of results; unavailable with `after`. */
              before?: never;
            }
          | {
              /** The cursor used to get the next page of results; unavailable with `before`. */
              after?: never;
              /** The cursor used to get the previous page of results. */
              before?: string;
            }
        ))
      | ({
          /** A list of IDs that identify the videos to get; unavailable when `game_id` is specified. */
          id?: never;
          /** The ID of the user whose list of videos to get; unavailable when `game_id` is specified. */
          user_id?: never;
          /** The category or game ID whose videos to get. */
          game_id: string;
          /** Filters videos by the owner's broadcast language. */
          language?: string;
          /** Filters videos by when they were created. */
          period?: "all" | "day" | "month" | "week";
          /** The order in which to sort the returned videos. */
          sort?: "time" | "trending" | "views";
          /** Filters videos by their type. */
          type?: "all" | "archive" | "highlight" | "upload";
          /** The maximum number of items to return per page (1–100, default 20). */
          first?: number;
        } & (
          | {
              /** The cursor used to get the next page of results. */
              after?: string;
              /** The cursor used to get the previous page of results; unavailable with `after`. */
              before?: never;
            }
          | {
              /** The cursor used to get the next page of results; unavailable with `before`. */
              after?: never;
              /** The cursor used to get the previous page of results. */
              before?: string;
            }
        )),
  ): Promise<{
    /** The list of published videos that match the filter criteria. */
    data: {
      /** An ID that identifies the video. */
      id: string;
      /** The ID of the stream that the video originated from if its type is `archive`; otherwise, null. */
      stream_id: string | null;
      /** The ID of the broadcaster that owns the video. */
      user_id: string;
      /** The broadcaster's login name. */
      user_login: string;
      /** The broadcaster's display name. */
      user_name: string;
      /** The video's title. */
      title: string;
      /** The video's description. */
      description: string;
      /** The UTC date and time (RFC3339) of when the video was created. */
      created_at: string;
      /** The UTC date and time (RFC3339) of when the video was published. */
      published_at: string | null;
      /** The video's URL. */
      url: string;
      /** A URL to a thumbnail image of the video. Replace the width and height placeholders before using it. */
      thumbnail_url: string;
      /** The video's viewable state. Always set to `public`. */
      viewable: "public";
      /** The number of times that users have watched the video. */
      view_count: number;
      /** The ISO 639-1 two-letter language code that the video was broadcast in, or `other`. */
      language: string;
      /** The video's type. */
      type: "archive" | "highlight" | "upload" | "past_premiere" | "premiere_upload";
      /** The video's length in hours, minutes, and seconds, with leading zero units left out. */
      duration: string;
      /** The segments that Twitch Audio Recognition muted; null if there are none or an app access token was used. */
      muted_segments:
        | {
            /** The length of the muted segment, in seconds. */
            duration: number;
            /** The offset, in seconds, from the beginning of the video to the muted segment. */
            offset: number;
          }[]
        | null;
    }[];
    /** Pagination information for the returned videos. */
    pagination: {
      /** The cursor used to get the next or previous page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/videos", params));
  }

  /**
   * Deletes one or more videos.
   *
   * Authorization:
   * 👤: `channel:manage:videos`
   *
   * @see https://dev.twitch.tv/docs/api/reference/videos/#delete-videos
   */
  deleteVideos(params: {
    /** The list of videos to delete (maximum 5). */
    id: string | string[];
  }): Promise<{
    /** The list of IDs of the videos that were deleted. */
    data: string[];
  }> {
    return this.client.request("DELETE", buildUrl("/videos", params));
  }
}
