import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Guest Star API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/guest-star/
 */
export class GuestStar extends Endpoint {
  /**
   * Gets the Guest Star settings for a broadcaster's channel.
   *
   * Authorization:
   * 👤: `channel:read:guest_star` or `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:read:guest_star` or `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#get-channel-guest-star-settings
   */
  getChannelGuestStarSettings(params: {
    /** The ID of the broadcaster whose Guest Star settings to get. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
  }): Promise<{
    /** The channel's Guest Star settings. */
    data: {
      /** Whether Guest Star moderators can make an assigned guest live. */
      is_moderator_send_live_enabled: boolean;
      /** The number of slots available in the Guest Star call interface (1–6). */
      slot_count: number;
      /** Whether browser sources subscribed to the channel output audio. */
      is_browser_source_audio_enabled: boolean;
      /**
       * The layout used for guests in the browser source.
       * @remarks Other values reported by Twitch are treated as `"TILED"`.
       */
      group_layout:
        | /** All live guests are tiled within the browser source with the same size. */ "TILED"
        | /** Live guests are tiled with the same size, except an active screen share is larger. */ "SCREENSHARE";
      /** The token used to generate browser source URLs, or `null` for a moderator. */
      browser_source_token: string | null;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/guest_star/channel_settings", params));
  }

  /**
   * Updates the Guest Star settings for a broadcaster's channel.
   *
   * At least one setting must be included in the request body, or
   * `regenerate_browser_sources` must be `true`.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star`
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#update-channel-guest-star-settings
   */
  updateChannelGuestStarSettings(
    params: {
      /** The ID of the broadcaster whose Guest Star settings to update. */
      broadcaster_id: string;
      /** Whether Guest Star moderators can make an assigned guest live. */
      is_moderator_send_live_enabled?: boolean;
      /** The number of slots available in the Guest Star call interface (1–6). */
      slot_count?: number;
      /** Whether browser sources subscribed to the channel output audio. */
      is_browser_source_audio_enabled?: boolean;
      /** The layout used for guests in the browser source. */
      group_layout?:
        | /** All live guests are tiled within the browser source with the same size. */ "TILED"
        | /** Live guests are tiled with the same size, except an active screen share is larger. */ "SCREENSHARE";
      /** Whether to invalidate all existing browser sources by regenerating their authentication token. */
      regenerate_browser_sources?: boolean;
    } & (
      | {
          /** Whether Guest Star moderators can make an assigned guest live. */
          is_moderator_send_live_enabled: boolean;
        }
      | {
          /** The number of slots available in the Guest Star call interface (1–6). */
          slot_count: number;
        }
      | {
          /** Whether browser sources subscribed to the channel output audio. */
          is_browser_source_audio_enabled: boolean;
        }
      | {
          /** The layout used for guests in the browser source. */
          group_layout:
            | /** All live guests are tiled within the browser source with the same size. */ "TILED"
            | /** Live guests are tiled with the same size, except an active screen share is larger. */ "SCREENSHARE";
        }
      | {
          /** Whether to invalidate all existing browser sources by regenerating their authentication token. */
          regenerate_browser_sources: true;
        }
    ),
  ): Promise<void> {
    const { broadcaster_id, ...data } = params;
    return this.client.request("PATCH", buildUrl("/guest_star/channel_settings", { broadcaster_id }), data);
  }

  /**
   * Gets the pending invites for a Guest Star session.
   *
   * Authorization:
   * 👤: `channel:read:guest_star` or `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:read:guest_star` or `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#get-guest-star-invites
   */
  getGuestStarInvites(params: {
    /** The ID of the broadcaster running the Guest Star session. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
    /** The ID of the session whose invites to get. */
    session_id: string;
  }): Promise<{
    /** The pending invites for the Guest Star session. */
    data: {
      /** The Twitch user ID of the invited guest. */
      user_id: string;
      /** The UTC date and time when the invite was created or last updated. */
      invited_at: string;
      /**
       * The invited guest's join state.
       * @remarks The endpoint returns only guests in the `"INVITED"` state.
       */
      status: /** The guest has been invited but has not acknowledged the invitation. */ "INVITED";
      /** Whether the invited guest has enabled their local video device; `false` means they hid it. */
      is_video_enabled: boolean;
      /** Whether the invited guest has enabled their local audio device; `false` means they muted it. */
      is_audio_enabled: boolean;
      /** Whether the invited guest has a video device available for sharing. */
      is_video_available: boolean;
      /** Whether the invited guest has an audio device available for sharing. */
      is_audio_available: boolean;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/guest_star/invites", params));
  }

  /**
   * Sends an invite to a guest for a Guest Star session.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#send-guest-star-invite
   */
  sendGuestStarInvite(params: {
    /** The ID of the broadcaster running the Guest Star session. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
    /** The ID of the session for which to invite the guest. */
    session_id: string;
    /** The Twitch user ID of the guest to invite. */
    guest_id: string;
  }): Promise<void> {
    return this.client.request("POST", buildUrl("/guest_star/invites", params));
  }

  /**
   * Revokes a previously sent Guest Star invite.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#delete-guest-star-invite
   */
  deleteGuestStarInvite(params: {
    /** The ID of the broadcaster running the Guest Star session. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
    /** The ID of the session whose invite to revoke. */
    session_id: string;
    /** The Twitch user ID of the invited guest whose invite to revoke. */
    guest_id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/guest_star/invites", params));
  }

  /**
   * Gets information about an ongoing Guest Star session.
   *
   * Authorization:
   * 👤: `channel:read:guest_star` or `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:read:guest_star` or `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#get-guest-star-session
   */
  getGuestStarSession(params: {
    /** The ID of the user hosting the Guest Star session. */
    broadcaster_id: string;
    /** The ID of the broadcaster, guest, invited user, or Guest Star moderator making the request. */
    moderator_id: string;
  }): Promise<{
    /** The Guest Star session details. */
    data: {
      /** The ID that uniquely identifies the Guest Star session. */
      id: string;
      /** The guests currently interacting with the Guest Star session. */
      guests: {
        /**
         * The guest's slot assignment identifier. The host normally occupies slot `"0"`;
         * if the caller holds a guest slot, that slot is numbered `"0"` from the caller's
         * perspective. Other guests receive consecutive IDs, and `"SCREENSHARE"` identifies
         * screen share.
         */
        slot_id: string;
        /** Whether the guest is visible in the browser source in the host's streaming software. */
        is_live: boolean;
        /** The Twitch user ID of the guest. */
        user_id: string;
        /** The host's volume setting for the guest (0–200; default 100). */
        volume: number;
        /** The timestamp when the guest was assigned a slot in the session. */
        assigned_at: string;
        /** The audio state for the assigned slot. */
        audio: {
          /** Whether the host allows the guest's audio to be seen or heard in the session. */
          is_host_enabled: boolean;
          /** Whether the guest allows their audio to be transmitted to the session. */
          is_guest_enabled: boolean;
          /** Whether the guest has an appropriate audio device available for transmission. */
          is_available: boolean;
        };
        /** The video state for the assigned slot. */
        video: {
          /** Whether the host allows the guest's video to be seen or heard in the session. */
          is_host_enabled: boolean;
          /** Whether the guest allows their video to be transmitted to the session. */
          is_guest_enabled: boolean;
          /** Whether the guest has an appropriate video device available for transmission. */
          is_available: boolean;
        };
      }[];
    }[];
  }> {
    return this.client.request("GET", buildUrl("/guest_star/session", params));
  }

  /**
   * Creates a Guest Star session for a broadcaster.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star`
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#create-guest-star-session
   */
  createGuestStarSession(params: {
    /** The ID of the broadcaster for whom to create a Guest Star session. */
    broadcaster_id: string;
  }): Promise<{
    /** The Guest Star session details. */
    data: {
      /** The ID that uniquely identifies the Guest Star session. */
      id: string;
      /**
       * The guests currently interacting with the Guest Star session. On creation, the
       * session contains the broadcaster as a solo guest.
       */
      guests: {
        /**
         * The guest's slot assignment identifier. The host occupies slot `"0"`, guests
         * receive consecutive numeric IDs, and `"SCREENSHARE"` identifies screen share.
         */
        slot_id: string;
        /** Whether the guest is visible in the browser source in the host's streaming software. */
        is_live: boolean;
        /** The Twitch user ID of the guest. */
        user_id: string;
        /** The host's volume setting for the guest (0–200; default 100). */
        volume: number;
        /** The timestamp when the guest was assigned a slot in the session. */
        assigned_at: string;
        /** The audio state for the assigned slot. */
        audio: {
          /** Whether the host allows the guest's audio to be seen or heard in the session. */
          is_host_enabled: boolean;
          /** Whether the guest allows their audio to be transmitted to the session. */
          is_guest_enabled: boolean;
          /** Whether the guest has an appropriate audio device available for transmission. */
          is_available: boolean;
        };
        /** The video state for the assigned slot. */
        video: {
          /** Whether the host allows the guest's video to be seen or heard in the session. */
          is_host_enabled: boolean;
          /** Whether the guest allows their video to be transmitted to the session. */
          is_guest_enabled: boolean;
          /** Whether the guest has an appropriate video device available for transmission. */
          is_available: boolean;
        };
      }[];
    }[];
  }> {
    return this.client.request("POST", buildUrl("/guest_star/session", params));
  }

  /**
   * Ends a Guest Star session on behalf of a broadcaster.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star`
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#end-guest-star-session
   */
  endGuestStarSession(params: {
    /** The ID of the broadcaster whose Guest Star session to end. */
    broadcaster_id: string;
    /** The ID of the Guest Star session to end. */
    session_id: string;
  }): Promise<{
    /** The Guest Star session details. */
    data: {
      /** The ID that uniquely identifies the Guest Star session. */
      id: string;
      /** The guests that were interacting with the ended Guest Star session. */
      guests: {
        /**
         * The guest's slot assignment identifier. The host occupies slot `"0"`, guests
         * receive consecutive numeric IDs, and `"SCREENSHARE"` identifies screen share.
         */
        slot_id: string;
        /** Whether the guest is visible in the browser source in the host's streaming software. */
        is_live: boolean;
        /** The Twitch user ID of the guest. */
        user_id: string;
        /** The host's volume setting for the guest (0–200; default 100). */
        volume: number;
        /** The timestamp when the guest was assigned a slot in the session. */
        assigned_at: string;
        /** The audio state for the assigned slot. */
        audio: {
          /** Whether the host allows the guest's audio to be seen or heard in the session. */
          is_host_enabled: boolean;
          /** Whether the guest allows their audio to be transmitted to the session. */
          is_guest_enabled: boolean;
          /** Whether the guest has an appropriate audio device available for transmission. */
          is_available: boolean;
        };
        /** The video state for the assigned slot. */
        video: {
          /** Whether the host allows the guest's video to be seen or heard in the session. */
          is_host_enabled: boolean;
          /** Whether the guest allows their video to be transmitted to the session. */
          is_guest_enabled: boolean;
          /** Whether the guest has an appropriate video device available for transmission. */
          is_available: boolean;
        };
      }[];
    }[];
  }> {
    return this.client.request("DELETE", buildUrl("/guest_star/session", params));
  }

  /**
   * Assigns an invited guest to a slot in an active Guest Star session.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#assign-guest-star-slot
   */
  assignGuestStarSlot(params: {
    /** The ID of the broadcaster running the Guest Star session. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
    /** The ID of the Guest Star session in which to assign the slot. */
    session_id: string;
    /** The Twitch user ID of the invited guest to assign to a slot. */
    guest_id: string;
    /**
     * The slot assignment to give the guest. It must be a numeric identifier between
     * `"1"` and the session's maximum slot count; an occupied slot is replaced.
     */
    slot_id: string;
  }): Promise<void> {
    return this.client.request("POST", buildUrl("/guest_star/slot", params));
  }

  /**
   * Moves a guest assignment between slots in an active Guest Star session.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#update-guest-star-slot
   */
  updateGuestStarSlot(params: {
    /** The ID of the broadcaster running the Guest Star session. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
    /** The ID of the Guest Star session in which to update the slot. */
    session_id: string;
    /** The guest slot assignment to move (a numeric ID from `"1"` through `"5"`). */
    source_slot_id: string;
    /**
     * The guest slot to move the assignment to (a numeric ID from `"1"` through `"5"`).
     * An occupied destination swaps the guest into the source slot.
     */
    destination_slot_id: string;
  }): Promise<void> {
    return this.client.request("PATCH", buildUrl("/guest_star/slot", params));
  }

  /**
   * Removes a guest from a slot in an active Guest Star session.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#delete-guest-star-slot
   */
  deleteGuestStarSlot(params: {
    /** The ID of the broadcaster running the Guest Star session. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
    /** The ID of the Guest Star session in which to remove the slot assignment. */
    session_id: string;
    /** The Twitch user ID of the guest to remove from the session. */
    guest_id: string;
    /** The ID of the slot assignment to remove. */
    slot_id: string;
    /** Whether to send the removed guest back to the session's invite queue. */
    should_reinvite_guest?: boolean;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/guest_star/slot", params));
  }

  /**
   * Updates the audio, video, or live state of an assigned Guest Star slot.
   *
   * At least one of `is_audio_enabled`, `is_video_enabled`, or `is_live` must be provided.
   *
   * Authorization:
   * 👤: `channel:manage:guest_star` for the broadcaster
   * 👤: `moderator:manage:guest_star` for a moderator
   *
   * @see https://dev.twitch.tv/docs/api/reference/guest-star/#update-guest-star-slot-settings
   */
  updateGuestStarSlotSettings(
    params: {
      /** The ID of the broadcaster running the Guest Star session. */
      broadcaster_id: string;
      /** The ID of the broadcaster or moderator making the request. */
      moderator_id: string;
      /** The ID of the Guest Star session containing the slot. */
      session_id: string;
      /** The ID of the assigned slot to update. */
      slot_id: string;
      /** Whether the slot may share audio with the rest of the session; `false` mutes it in all views. */
      is_audio_enabled?: boolean;
      /** Whether the slot may share video with the rest of the session; `false` removes video in all views. */
      is_video_enabled?: boolean;
      /** Whether the assigned user is visible or audible in public subscriptions. */
      is_live?: boolean;
    } & (
      | {
          /** Whether the slot may share audio with the rest of the session; `false` mutes it in all views. */
          is_audio_enabled: boolean;
        }
      | {
          /** Whether the slot may share video with the rest of the session; `false` removes video in all views. */
          is_video_enabled: boolean;
        }
      | {
          /** Whether the assigned user is visible or audible in public subscriptions. */
          is_live: boolean;
        }
    ),
  ): Promise<void> {
    return this.client.request("PATCH", buildUrl("/guest_star/slot_settings", params));
  }
}
