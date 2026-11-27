import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Clips API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/clips/
 */
export class Clips extends Endpoint {
  /**
   * Gets one or more video clips by broadcaster ID, game ID, or clip ID(s).
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/clips/#get-clips
   */
  getClips(params: {
    /** Broadcaster ID whose clips to retrieve. */
    broadcaster_id?: string;
    /** Game ID whose clips to retrieve. */
    game_id?: string;
    /** Clip ID or list of clip IDs to retrieve (max 100). */
    id?: string | string[];
    /** Start date (RFC3339) of the clip creation window. */
    started_at?: string;
    /** End date (RFC3339) of the clip creation window (ignored without `started_at`). */
    ended_at?: string;
    /** Maximum number of clips per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the previous page of results. */
    before?: string;
    /** Cursor used to get the next page of results. */
    after?: string;
    /** Filter by featured status (`true` = featured only, `false` = non-featured only). */
    is_featured?: boolean;
  }): Promise<{
    data: {
      /** An ID that uniquely identifies the clip. */
      id: string;
      /** A URL to the clip. */
      url: string;
      /** A URL to embed the clip in an iframe. */
      embed_url: string;
      /** The ID of the broadcaster whose stream was clipped. */
      broadcaster_id: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** The ID of the user that created the clip. */
      creator_id: string;
      /** The creator's display name. */
      creator_name: string;
      /** ID of the source VOD, or `""` if unavailable. */
      video_id: string;
      /** The ID of the game played when the clip was created. */
      game_id: string;
      /** ISO 639-1 two-letter language code or `"other"`. */
      language: string;
      /** The title of the clip. */
      title: string;
      /** Number of times the clip has been viewed. */
      view_count: number;
      /** UTC date and time (RFC3339) when the clip was created. */
      created_at: string;
      /** URL to a thumbnail image of the clip. */
      thumbnail_url: string;
      /** Length of the clip in seconds (precision 0.1). */
      duration: number;
      /** Zero-based offset in seconds from the start of the VOD, or `null`. */
      vod_offset: number | null;
      /** Whether the clip is featured. */
      is_featured: boolean;
    }[];
    pagination: {
      /** Cursor used to fetch the next or previous page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/clips", params));
  }

  /**
   * Creates a clip from the broadcaster's live stream.
   *
   * Authorization:
   * 👤: `clips:edit`
   *
   * @see https://dev.twitch.tv/docs/api/reference/clips/#create-clip
   */
  createClip(params: {
    /** The ID of the broadcaster whose live stream to clip. */
    broadcaster_id: string;
    /** Optional title for the clip. */
    title?: string;
    /** Clip length in seconds (`5`–`60`, precision `0.1`, default `30`). */
    duration?: number;
  }): Promise<{
    data: {
      /** An ID that uniquely identifies the clip. */
      id: string;
      /** URL to edit, feature, download, and publish the clip. */
      edit_url: string;
    }[];
  }> {
    return this.client.request("POST", buildUrl("/clips", params));
  }

  /**
   * Gets download URLs for up to 10 clips for a broadcaster.
   *
   * Authorization:
   * 🤖: `editor:manage:clips` or `channel:manage:clips`
   * 👤: `editor:manage:clips` or `channel:manage:clips`
   *
   * @see https://dev.twitch.tv/docs/api/reference/clips/#get-clips-download
   */
  getClipsDownload(params: {
    /** User ID of the editor (or broadcaster, matching `user_id` in the token). */
    editor_id: string;
    /** The ID of the broadcaster whose clips to download. */
    broadcaster_id: string;
    /** Clip ID or list of clip IDs to download (maximum 10). */
    clip_id: string | string[];
  }): Promise<{
    data: {
      /** An ID that uniquely identifies the clip. */
      clip_id: string;
      /** Landscape download URL, or `null` if unavailable. */
      landscape_download_url: string | null;
      /** Portrait download URL, or `null` if unavailable. */
      portrait_download_url: string | null;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/clips/downloads", params));
  }

  /**
   * Creates a clip from a broadcaster's VOD.
   *
   * Authorization:
   * 🤖: `editor:manage:clips` or `channel:manage:clips`
   * 👤: `editor:manage:clips` or `channel:manage:clips`
   *
   * @see https://dev.twitch.tv/docs/api/reference/clips/#create-clip-from-vod
   */
  createClipFromVOD(params: {
    /** User ID of the editor (or broadcaster, matching `user_id` in the token). */
    editor_id: string;
    /** The user ID for the channel to create a clip for. */
    broadcaster_id: string;
    /** ID of the VOD to clip. */
    vod_id: string;
    /** Zero-based offset in seconds where the clip ends in the VOD. */
    vod_offset: number;
    /** Title of the clip. */
    title: string;
    /** Clip length in seconds (`5`–`60`, precision `0.1`, default `30`). */
    duration?: number;
  }): Promise<{
    data: {
      /** An ID that uniquely identifies the clip. */
      id: string;
      /** URL to edit, feature, download, and publish the clip. */
      edit_url: string;
    }[];
  }> {
    return this.client.request("POST", buildUrl("/videos/clips", params));
  }
}
