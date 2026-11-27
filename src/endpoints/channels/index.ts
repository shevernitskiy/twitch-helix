import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Channels API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channels/
 */
export class Channels extends Endpoint {
  /**
   * Gets information about one or more channels.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/channels/#get-channel-information
   * @param broadcaster_id Broadcaster ID or list of broadcaster IDs (maximum 100).
   */
  getChannelInformation(broadcaster_id: string | string[]): Promise<{
    data: {
      /** An ID that uniquely identifies the broadcaster. */
      broadcaster_id: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** ISO 639-1 two-letter language code or `"other"`. */
      broadcaster_language: string;
      /** Name of the game currently or last played, or `""` if never played. */
      game_name: string;
      /** ID of the game currently or last played, or `""` if never played. */
      game_id: string;
      /** Stream title currently or last streamed, or `""` if never streamed. */
      title: string;
      /** Stream delay setting in seconds (0 unless partner token owner with active stream). */
      delay: number;
      /** Tags applied to the channel. */
      tags: string[];
      /** Content classification labels applied to the channel. */
      content_classification_labels: string[];
      /** Whether the channel has branded content enabled. */
      is_branded_content: boolean;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/channels", { broadcaster_id }));
  }

  /**
   * Updates a channel's properties.
   *
   * Authorization:
   * 👤: `channel:manage:broadcast` or `user:edit:broadcast`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channels/#modify-channel-information
   * @param broadcaster_id The ID of the broadcaster whose channel to update (must match token user).
   * @param data Channel fields to update.
   */
  modifyChannelInformation(
    broadcaster_id: string,
    data: {
      /** ID of the game being played (`"0"` or `""` to unset). */
      game_id?: string;
      /** Preferred language as ISO 639-1 two-letter code or `"other"`. */
      broadcaster_language?: string;
      /** Stream title (must not be empty string). */
      title?: string;
      /** Broadcast delay in seconds (Partner only, max 900). */
      delay?: number;
      /** Channel tags. */
      tags?: string[];
      /** Content classification labels to enable or disable on the channel. */
      content_classification_labels?: {
        /** Content classification label ID. */
        id:
          | "DebatedSocialIssuesAndPolitics"
          | "DrugsIntoxication"
          | "SexualThemes"
          | "ViolentGraphic"
          | "Gambling"
          | "ProfanityVulgarity";
        /** Whether the label should be enabled (`true`) or disabled (`false`). */
        is_enabled: boolean;
      }[];
      /** Whether the channel has branded content. */
      is_branded_content?: boolean;
    },
  ): Promise<void> {
    return this.client.request("PATCH", "/channels?broadcaster_id=" + encodeURIComponent(broadcaster_id), data);
  }

  /**
   * Gets the broadcaster's list of editors.
   *
   * Authorization:
   * 👤: `channel:read:editors`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channels/#get-channel-editors
   * @param broadcaster_id The ID of the broadcaster (must match token user).
   */
  getChannelEditors(broadcaster_id: string): Promise<{
    data: {
      /** An ID that uniquely identifies a user with editor permissions. */
      user_id: string;
      /** The user's display name. */
      user_name: string;
      /** UTC date and time (RFC3339) when the user became an editor. */
      created_at: string;
    }[];
  }> {
    return this.client.request("GET", "/channels/editors?broadcaster_id=" + encodeURIComponent(broadcaster_id));
  }

  /**
   * Gets a list of broadcasters that the specified user follows, or checks if they follow a specific broadcaster.
   *
   * Authorization:
   * 👤: `user:read:follows`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channels/#get-followed-channels
   */
  getFollowedChannels(params: {
    /** User ID whose followed broadcasters to get (must match token user). */
    user_id: string;
    /** Optional broadcaster ID to check whether the user follows them. */
    broadcaster_id?: string;
    /** Maximum number of items per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** An ID that uniquely identifies the followed broadcaster. */
      broadcaster_id: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** UTC timestamp when the user started following the broadcaster. */
      followed_at: string;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
    /** Total number of broadcasters that the user follows. */
    total: number;
  }> {
    return this.client.request("GET", buildUrl("/channels/followed", params));
  }

  /**
   * Gets a list of users that follow the specified broadcaster, or checks if a specific user follows them.
   *
   * Authorization:
   * 👤: `moderator:read:followers`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channels/#get-channel-followers
   */
  getChannelFollowers(params: {
    /** The broadcaster's ID. */
    broadcaster_id: string;
    /** Optional user ID to check whether that user follows the broadcaster. */
    user_id?: string;
    /** Maximum number of items per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** UTC timestamp when the user started following the broadcaster. */
      followed_at: string;
      /** An ID that uniquely identifies the follower. */
      user_id: string;
      /** The user's login name. */
      user_login: string;
      /** The user's display name. */
      user_name: string;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
    /** Total number of users that follow this broadcaster. */
    total: number;
  }> {
    return this.client.request("GET", buildUrl("/channels/followers", params));
  }
}
