import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Chat API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/chat/
 */
export class Chat extends Endpoint {
  /**
   * Sends an announcement to a broadcaster's chat room.
   *
   * Authorization:
   * 👤: `moderator:manage:announcements`
   * 🤖: app access token; the `moderator_id` user must have granted `moderator:manage:announcements`
   * and `user:bot`, and the `broadcaster_id` user must have granted `channel:bot`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#send-chat-announcement
   */
  sendChatAnnouncement(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** The ID of a user who may moderate the broadcaster's chat room, or the broadcaster's ID. */
    moderator_id: string;
    /** Announcement text (maximum 500 characters). */
    message: string;
    /** Announcement highlight color. */
    color?: "blue" | "green" | "orange" | "purple" | "primary";
    /**
     * Whether to send only to the source channel in a shared chat session.
     * This parameter is supported only with an app access token.
     */
    for_source_only?: boolean;
  }): Promise<void> {
    const { broadcaster_id, moderator_id, ...data } = params;
    return this.client.request("POST", buildUrl("/chat/announcements", { broadcaster_id, moderator_id }), data);
  }

  /**
   * Gets a broadcaster's custom chat badges.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   * 👤: user access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-channel-chat-badges
   */
  getChannelChatBadges(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
  }): Promise<{
    /** The list of chat badges. */
    data: {
      /** Badge set ID. */
      set_id: string;
      /** Badge versions in the set. */
      versions: {
        /** Badge version ID. */
        id: string;
        /** Small badge image URL. */
        image_url_1x: string;
        /** Medium badge image URL. */
        image_url_2x: string;
        /** Large badge image URL. */
        image_url_4x: string;
        /** Badge title. */
        title: string;
        /** Badge description. */
        description: string;
        /** Action performed when the badge is clicked. */
        click_action: string | null;
        /** URL opened when the badge is clicked. */
        click_url: string | null;
      }[];
    }[];
  }> {
    return this.client.request("GET", buildUrl("/chat/badges", params));
  }

  /**
   * Gets Twitch's global chat badges.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   * 👤: user access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-global-chat-badges
   */
  getGlobalChatBadges(): Promise<{
    /** The list of chat badges. */
    data: {
      /** Badge set ID. */
      set_id: string;
      /** Badge versions in the set. */
      versions: {
        /** Badge version ID. */
        id: string;
        /** Small badge image URL. */
        image_url_1x: string;
        /** Medium badge image URL. */
        image_url_2x: string;
        /** Large badge image URL. */
        image_url_4x: string;
        /** Badge title. */
        title: string;
        /** Badge description. */
        description: string;
        /** Action performed when the badge is clicked. */
        click_action: string | null;
        /** URL opened when the badge is clicked. */
        click_url: string | null;
      }[];
    }[];
  }> {
    return this.client.request("GET", "/chat/badges/global");
  }

  /**
   * Gets users connected to a broadcaster's chat room.
   *
   * Authorization:
   * 👤: `moderator:read:chatters`
   * 🤖: app access token; the `moderator_id` user must have granted `moderator:read:chatters`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-chatters
   */
  getChatters(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** The ID of the broadcaster or one of the broadcaster's moderators. It must match the user ID in a user access token. */
    moderator_id: string;
    /** Maximum number of chatters per page (1–1,000). The default is 100. */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The users connected to the broadcaster's chat room. */
    data: {
      /** User ID. */
      user_id: string;
      /** User's login name. */
      user_login: string;
      /** User's display name. */
      user_name: string;
    }[];
    /** Information used to page through the results. */
    pagination: {
      /** Cursor used to get the next page of results. */
      cursor?: string;
    };
    /** Total number of connected users. */
    total: number;
  }> {
    return this.client.request("GET", buildUrl("/chat/chatters", params));
  }

  /**
   * Gets the chat name colors for one or more users.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   * 👤: user access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-user-chat-color
   */
  getUserChatColor(params: {
    /** User ID or list of IDs (maximum 100). */
    user_id: string | string[];
  }): Promise<{
    /** The users and their chat name colors, or `null` if none of the specified users were found. */
    data:
      | {
          /** User ID. */
          user_id: string;
          /** User's login name. */
          user_login: string;
          /** User's display name. */
          user_name: string;
          /** Hex color code, or an empty string. */
          color: string;
        }[]
      | null;
  }> {
    return this.client.request("GET", buildUrl("/chat/color", params));
  }

  /**
   * Updates the authenticated user's chat name color.
   *
   * Authorization:
   * 👤: `user:manage:chat_color`
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#update-user-chat-color
   */
  updateUserChatColor(params: {
    /** User ID (must match the token user). */
    user_id: string;
    /**
     * The color to use for the user's name in chat.
     * Turbo and Prime users may use a Hex color code; all users may use a named color.
     */
    color:
      | "blue"
      | "blue_violet"
      | "cadet_blue"
      | "chocolate"
      | "coral"
      | "dodger_blue"
      | "firebrick"
      | "golden_rod"
      | "green"
      | "hot_pink"
      | "orange_red"
      | "red"
      | "sea_green"
      | "spring_green"
      | "yellow_green"
      | `#${string}`;
  }): Promise<void> {
    return this.client.request("PUT", buildUrl("/chat/color", params));
  }

  /**
   * Gets a broadcaster's custom emotes.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   * 👤: user access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-channel-emotes
   */
  getChannelEmotes(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
  }): Promise<{
    /** The list of emotes. */
    data: {
      /** Emote ID. */
      id: string;
      /** Emote name. */
      name: string;
      /** Emote image URLs. */
      images: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      };
      /** Subscriber tier, or an empty string for non-subscription emotes. */
      tier: string;
      /** Emote type. */
      emote_type:
        | "none"
        | "bitstier"
        | "follower"
        | "subscriptions"
        | "channelpoints"
        | "rewards"
        | "hypetrain"
        | "prime"
        | "turbo"
        | "smilies"
        | "globals"
        | "owl2019"
        | "twofactor"
        | "limitedtime";
      /** Emote set ID. */
      emote_set_id: string;
      /** Available emote formats. */
      format: ("animated" | "static")[];
      /** Available emote scales. */
      scale: ("1.0" | "2.0" | "3.0")[];
      /** Available emote themes. */
      theme_mode: ("dark" | "light")[];
    }[];
    /** Templated CDN URL. */
    template: string;
  }> {
    return this.client.request("GET", buildUrl("/chat/emotes", params));
  }

  /**
   * Gets Twitch's global emotes.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   * 👤: user access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-global-emotes
   */
  getGlobalEmotes(): Promise<{
    /** The list of global emotes. */
    data: {
      /** Emote ID. */
      id: string;
      /** Emote name. */
      name: string;
      /** Emote image URLs. */
      images: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      };
      /** Available emote formats. */
      format: ("animated" | "static")[];
      /** Available emote scales. */
      scale: ("1.0" | "2.0" | "3.0")[];
      /** Available emote themes. */
      theme_mode: ("dark" | "light")[];
    }[];
    /** Templated CDN URL. */
    template: string;
  }> {
    return this.client.request("GET", "/chat/emotes/global");
  }

  /**
   * Gets emotes from one or more emote sets.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   * 👤: user access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-emote-sets
   */
  getEmoteSets(params: {
    /** Emote set ID or list of IDs (maximum 25). */
    emote_set_id: string | string[];
  }): Promise<{
    /** The list of emotes. */
    data: {
      /** Emote ID. */
      id: string;
      /** Emote name. */
      name: string;
      /** Emote image URLs. */
      images: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      };
      /** Emote type. */
      emote_type:
        | "none"
        | "bitstier"
        | "follower"
        | "subscriptions"
        | "channelpoints"
        | "rewards"
        | "hypetrain"
        | "prime"
        | "turbo"
        | "smilies"
        | "globals"
        | "owl2019"
        | "twofactor"
        | "limitedtime";
      /** Emote set ID. */
      emote_set_id: string;
      /** Broadcaster ID that owns the emote. */
      owner_id: string;
      /** Available emote formats. */
      format: ("animated" | "static")[];
      /** Available emote scales. */
      scale: ("1.0" | "2.0" | "3.0")[];
      /** Available emote themes. */
      theme_mode: ("dark" | "light")[];
    }[];
    /** Templated CDN URL. */
    template: string;
  }> {
    return this.client.request("GET", buildUrl("/chat/emotes/set", params));
  }

  /**
   * Gets emotes available to a user.
   *
   * Authorization:
   * 👤: `user:read:emotes`
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-user-emotes
   */
  getUserEmotes(params: {
    /** User ID (must match the token user). */
    user_id: string;
    /** Broadcaster ID whose follower emotes to include. */
    broadcaster_id?: string;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The list of emotes. */
    data: {
      /** Emote ID. */
      id: string;
      /** Emote name. */
      name: string;
      /** Emote type, or an empty string. */
      emote_type:
        | ""
        | "none"
        | "bitstier"
        | "follower"
        | "subscriptions"
        | "channelpoints"
        | "rewards"
        | "hypetrain"
        | "prime"
        | "turbo"
        | "smilies"
        | "globals"
        | "owl2019"
        | "twofactor"
        | "limitedtime";
      /** Emote set ID, or an empty string. */
      emote_set_id: string;
      /** Emote owner ID, or an empty string. */
      owner_id: string;
      /** Available emote formats. */
      format: ("animated" | "static")[];
      /** Available emote scales. */
      scale: ("1.0" | "2.0" | "3.0")[];
      /** Available emote themes. */
      theme_mode: ("dark" | "light")[];
    }[];
    /** Templated CDN URL. */
    template: string;
    /** Information used to page through the results. */
    pagination: {
      /** Cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/chat/emotes/user", params));
  }

  /**
   * Sends a message to a broadcaster's chat room.
   *
   * Authorization:
   * 👤: `user:write:chat`; also requires `moderator:manage:chat_messages` when `pin` is `true`.
   * 🤖: app access token; the `sender_id` user must have granted `user:write:chat` and `user:bot`,
   * plus `moderator:manage:chat_messages` when `pin` is `true`; the `broadcaster_id` user must have
   * granted `channel:bot`, unless the sender is the broadcaster or a moderator.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#send-chat-message
   */
  sendChatMessage(
    params: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Sender ID (must match the token user). */
      sender_id: string;
      /** Message text (maximum 500 characters). */
      message: string;
    } & (
      | {
          /** The ID of the chat message being replied to. */
          reply_parent_message_id?: string;
          /**
           * Whether to send only to the source channel in a shared chat session.
           * This parameter is supported only with an app access token.
           */
          for_source_only?: boolean;
          /** Whether to send and immediately pin the message. Pinning can't be combined with the other fields in this variant. */
          pin?: false;
        }
      | {
          /** A reply isn't supported when pinning the message. */
          reply_parent_message_id?: never;
          /** A source-only message isn't supported when pinning the message. */
          for_source_only?: never;
          /** Whether to send and immediately pin the message for 20 minutes. */
          pin: true;
        }
    ),
  ): Promise<{
    /** The result of sending the chat message. */
    data: {
      /** Sent message ID. */
      message_id: string;
      /** Whether the message passed all checks and was sent. */
      is_sent: boolean;
      /** Reason the message was dropped, or `null` if it was sent. */
      drop_reason: {
        /** Code for why the message was dropped. */
        code:
          | "msg_duplicate"
          | "user_banned"
          | "user_warned"
          | "user_timed_out"
          | "emote_only_mode"
          | "slow_mode"
          | "followers_only_mode"
          | "subs_only_mode"
          | "unique_mode"
          | "verified_account"
          | "channel_settings"
          | "automod_held"
          | "msg_rejected"
          | "msg_bad_characters"
          | "banned_email_alias"
          | "banned_phone_alias"
          | "verified_phone_number"
          | "channel_suspended";
        /** Human-readable drop reason. */
        message: string;
      } | null;
    }[];
  }> {
    return this.client.request("POST", "/chat/messages", params);
  }

  /**
   * Gets a broadcaster's currently pinned chat message.
   *
   * Authorization:
   * 👤: `moderator:manage:chat_messages` or `moderator:read:chat_messages`
   * 🤖: app access token; the `moderator_id` user must have granted `user:bot` and either
   * `moderator:manage:chat_messages` or `moderator:read:chat_messages`; the `broadcaster_id` user
   * must have granted `channel:bot`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-pinned-chat-message
   */
  getPinnedChatMessage(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** The ID of the broadcaster or one of the broadcaster's moderators. It must match the user ID in a user access token. */
    moderator_id: string;
  }): Promise<{
    /** The currently pinned messages. The list is empty if none are pinned. */
    data: {
      /** Pinned message ID. */
      message_id: string;
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Sender user ID. */
      sender_user_id: string;
      /** Sender's login name. */
      sender_user_login: string;
      /** Sender's display name. */
      sender_user_name: string;
      /** User who pinned the message. */
      pinned_by_user_id: string;
      /** Pinner's login name. */
      pinned_by_user_login: string;
      /** Pinner's display name. */
      pinned_by_user_name: string;
      /** Pinned message contents, or `null` if unavailable. */
      message: {
        /** Plain message text. */
        text: string;
        /** Ordered message fragments. */
        fragments: {
          /** Fragment type. */
          type: "text" | "emote" | "cheermote" | "mention";
          /** Fragment text. */
          text: string;
          /** Cheermote metadata. */
          cheermote: {
            /** Cheermote prefix. */
            prefix: string;
            /** Number of Bits cheered. */
            bits: number;
            /** Cheermote tier. */
            tier: number;
          } | null;
          /** Emote metadata. */
          emote: {
            /** Emote ID. */
            id: string;
            /** Emote set ID. */
            emote_set_id: string;
            /** Emote owner ID. */
            owner_id: string;
            /** Available emote formats. */
            format: ("animated" | "static")[];
          } | null;
          /** Mention metadata. */
          mention: {
            /** Mentioned user's ID. */
            user_id: string;
            /** Mentioned user's login name. */
            user_login: string;
            /** Mentioned user's display name. */
            user_name: string;
          } | null;
        }[];
      } | null;
      /** Timestamp when the message was pinned. */
      starts_at: string;
      /** Expiry timestamp, or `null` if pinned until the stream ends. */
      ends_at: string | null;
      /** Timestamp of the last update. */
      updated_at: string;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/chat/pins", params));
  }

  /**
   * Pins a chat message.
   *
   * Authorization:
   * 👤: `moderator:manage:chat_messages`
   * 🤖: app access token; the `moderator_id` user must have granted `moderator:manage:chat_messages`
   * and `user:bot`, and the `broadcaster_id` user must have granted `channel:bot`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#pin-chat-message
   */
  pinChatMessage(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** The ID of the broadcaster or one of the broadcaster's moderators. It must match the user ID in a user access token. */
    moderator_id: string;
    /** Message ID. */
    message_id: string;
    /** Pin duration in seconds (30–1,800). If omitted, the message is pinned until the stream ends. */
    duration_seconds?: number;
  }): Promise<void> {
    return this.client.request("PUT", buildUrl("/chat/pins", params));
  }

  /**
   * Updates the duration of a pinned chat message.
   *
   * Authorization:
   * 👤: `moderator:manage:chat_messages`
   * 🤖: app access token; the `moderator_id` user must have granted `moderator:manage:chat_messages`
   * and `user:bot`, and the `broadcaster_id` user must have granted `channel:bot`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#update-pinned-chat-message
   */
  updatePinnedChatMessage(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** The ID of the broadcaster or one of the broadcaster's moderators. It must match the user ID in a user access token. */
    moderator_id: string;
    /** Pinned message ID. */
    message_id: string;
    /**
     * New pin duration in seconds (30–1,800), starting from now.
     * If omitted, the message is pinned until the stream ends.
     */
    duration_seconds?: number;
  }): Promise<void> {
    return this.client.request("PATCH", buildUrl("/chat/pins", params));
  }

  /**
   * Unpins a chat message.
   *
   * Authorization:
   * 👤: `moderator:manage:chat_messages`
   * 🤖: app access token; the `moderator_id` user must have granted `moderator:manage:chat_messages`
   * and `user:bot`, and the `broadcaster_id` user must have granted `channel:bot`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#unpin-chat-message
   */
  unpinChatMessage(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** The ID of the broadcaster or one of the broadcaster's moderators. It must match the user ID in a user access token. */
    moderator_id: string;
    /** Pinned message ID. */
    message_id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/chat/pins", params));
  }

  /**
   * Gets a broadcaster's chat settings.
   *
   * Authorization:
   * 👤: user access token (no scope is required for the basic response). To include the non-moderator
   * chat delay settings, the token must include `moderator:read:chat_settings` or
   * `moderator:manage:chat_settings`, and `moderator_id` must match the token's user ID.
   * 🤖: app access token (no scopes); moderator-specific delay settings aren't included.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-chat-settings
   */
  getChatSettings(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** Broadcaster or moderator ID used to request moderator-specific settings. */
    moderator_id?: string;
  }): Promise<{
    /** The list of chat settings. It contains a single object with all settings. */
    data: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Whether only emotes may be sent. */
      emote_mode: boolean;
      /** Whether only followers may participate. */
      follower_mode: boolean;
      /** The required follow duration in minutes. This is `null` if `follower_mode` is `false`. */
      follower_mode_duration: number | null;
      /** Moderator ID, present with moderator-specific settings. */
      moderator_id?: string;
      /** Whether non-moderator messages are delayed. */
      non_moderator_chat_delay?: boolean;
      /** The non-moderator message delay in seconds. This is `null` if `non_moderator_chat_delay` is `false`. */
      non_moderator_chat_delay_duration?: number | null;
      /** Whether slow mode is enabled. */
      slow_mode: boolean;
      /** The slow-mode wait time in seconds. This is `null` if `slow_mode` is `false`. */
      slow_mode_wait_time: number | null;
      /** Whether only subscribers may participate. */
      subscriber_mode: boolean;
      /** Whether unique messages are required. */
      unique_chat_mode: boolean;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/chat/settings", params));
  }

  /**
   * Updates a broadcaster's chat settings.
   *
   * Authorization:
   * 👤: `moderator:manage:chat_settings`
   * 🤖: app access token; the `moderator_id` user must have granted `moderator:manage:chat_settings`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#update-chat-settings
   */
  updateChatSettings(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** The ID of the broadcaster or one of the broadcaster's moderators. It must match the user ID in a user access token. */
    moderator_id: string;
    /** Whether only emotes may be sent. */
    emote_mode?: boolean;
    /** Whether only followers may participate. */
    follower_mode?: boolean;
    /** Required follow duration in minutes (0–129,600). Set only when `follower_mode` is `true`. */
    follower_mode_duration?: number;
    /** Whether non-moderator messages are delayed. */
    non_moderator_chat_delay?: boolean;
    /** Non-moderator message delay in seconds. Set only when `non_moderator_chat_delay` is `true`. */
    non_moderator_chat_delay_duration?: 2 | 4 | 6;
    /** Whether slow mode is enabled. */
    slow_mode?: boolean;
    /** Slow-mode wait time in seconds (3–120). Set only when `slow_mode` is `true`. */
    slow_mode_wait_time?: number;
    /** Whether only subscribers may participate. */
    subscriber_mode?: boolean;
    /** Whether unique messages are required. */
    unique_chat_mode?: boolean;
  }): Promise<{
    /** The list of chat settings. It contains a single object with all settings. */
    data: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Whether only emotes may be sent. */
      emote_mode: boolean;
      /** Whether only followers may participate. */
      follower_mode: boolean;
      /** The required follow duration in minutes. This is `null` if `follower_mode` is `false`. */
      follower_mode_duration: number | null;
      /** Moderator ID specified in the request. */
      moderator_id: string;
      /** Whether non-moderator messages are delayed. */
      non_moderator_chat_delay: boolean;
      /** The non-moderator message delay in seconds. This is `null` if `non_moderator_chat_delay` is `false`. */
      non_moderator_chat_delay_duration: number | null;
      /** Whether slow mode is enabled. */
      slow_mode: boolean;
      /** The slow-mode wait time in seconds. This is `null` if `slow_mode` is `false`. */
      slow_mode_wait_time: number | null;
      /** Whether only subscribers may participate. */
      subscriber_mode: boolean;
      /** Whether unique messages are required. */
      unique_chat_mode: boolean;
    }[];
  }> {
    const { broadcaster_id, moderator_id, ...data } = params;
    return this.client.request("PATCH", buildUrl("/chat/settings", { broadcaster_id, moderator_id }), data);
  }

  /**
   * Sends a Shoutout to another broadcaster.
   *
   * Authorization:
   * 👤: `moderator:manage:shoutouts`
   * 🤖: app access token; the `moderator_id` user must have granted `moderator:manage:shoutouts`
   * and `user:bot`, and the `from_broadcaster_id` user must have granted `channel:bot`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#send-a-shoutout
   */
  sendShoutout(params: {
    /** Broadcaster ID sending the Shoutout. */
    from_broadcaster_id: string;
    /** Broadcaster ID receiving the Shoutout. */
    to_broadcaster_id: string;
    /** Broadcaster or moderator ID sending the Shoutout. */
    moderator_id: string;
  }): Promise<void> {
    return this.client.request("POST", buildUrl("/chat/shoutouts", params));
  }

  /**
   * Gets a broadcaster's active shared chat session.
   *
   * Authorization:
   * 👤: user access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/chat/#get-shared-chat-session
   */
  getSharedChatSession(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
  }): Promise<{
    /** The active shared chat session, or an empty list if the broadcaster isn't in one. */
    data: {
      /** Shared chat session ID. */
      session_id: string;
      /** Host channel ID. */
      host_broadcaster_id: string;
      /** Active participant channel IDs. */
      participants: {
        /** Participant broadcaster ID. */
        broadcaster_id: string;
      }[];
      /** Session creation timestamp. */
      created_at: string;
      /** Last session update timestamp. */
      updated_at: string;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/shared_chat/session", params));
  }
}
