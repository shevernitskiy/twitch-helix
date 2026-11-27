import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Moderation API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/moderation/
 */
export class Moderation extends Endpoint {
  /**
   * Gets a broadcaster's list of VIPs.
   *
   * Authorization:
   * 👤: `channel:read:vips` or `channel:manage:vips`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#get-vips
   */
  getVIPs(params: {
    /** The ID of the broadcaster whose list of VIPs to get. */
    broadcaster_id: string;
    /** One or more user IDs used to filter the VIP list (maximum 100); non-VIP IDs are ignored. */
    user_id?: string | string[];
    /** The maximum number of items to return per page (1–100, default 20); ignored when `user_id` is set. */
    first?: number;
    /** The cursor used to get the next page of results; ignored when `user_id` is set. */
    after?: string;
  }): Promise<{
    /** The broadcaster's list of VIPs. */
    data: {
      /** The ID that uniquely identifies the VIP user. */
      user_id: string;
      /** The VIP user's display name. */
      user_name: string;
      /** The VIP user's login name. */
      user_login: string;
    }[];
    /** The pagination information, empty when no VIPs are returned or `user_id` is set. */
    pagination: {
      /** The cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/channels/vips", params));
  }

  /**
   * Adds a user as a VIP in a broadcaster's channel.
   *
   * A broadcaster may add at most 10 VIPs in a 10-second window.
   *
   * Authorization:
   * 👤: `channel:manage:vips`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#add-channel-vip
   */
  addChannelVIP(params: {
    /** The ID of the broadcaster adding the user as a VIP. */
    broadcaster_id: string;
    /** The ID of the user to add as a VIP. */
    user_id: string;
  }): Promise<void> {
    return this.client.request("POST", buildUrl("/channels/vips", params));
  }

  /**
   * Removes a user's VIP status in a broadcaster's channel.
   *
   * A broadcaster may remove at most 10 VIPs in a 10-second window.
   *
   * Authorization:
   * 👤: `channel:manage:vips`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#remove-channel-vip
   */
  removeChannelVIP(params: {
    /** The ID of the broadcaster that owns the channel. */
    broadcaster_id: string;
    /** The ID of the user to remove as a VIP. */
    user_id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/channels/vips", params));
  }

  /**
   * Allows or denies a chat message that AutoMod held for review.
   *
   * Authorization:
   * 👤: `moderator:manage:automod`
   * 🤖: app access token with `moderator:manage:automod` granted for `user_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#manage-held-automod-messages
   */
  manageHeldAutoModMessages(params: {
    /** The ID of the moderator approving or denying the held message. */
    user_id: string;
    /** The ID of the message to allow or deny. */
    msg_id: string;
    /** The action to take for the message; the value is case insensitive. */
    action:
      | /** Allow the held message to be published in chat. */ "ALLOW"
      | /** Deny the held message and keep it out of chat. */ "DENY";
  }): Promise<void> {
    return this.client.request("POST", "/moderation/automod/message", params);
  }

  /**
   * Gets a broadcaster's AutoMod settings.
   *
   * Authorization:
   * 👤: `moderator:read:automod_settings` or `moderator:manage:automod_settings`
   * 🤖: app access token with `moderator:read:automod_settings` or `moderator:manage:automod_settings` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#get-automod-settings
   */
  getAutoModSettings(params: {
    /** The ID of the broadcaster whose AutoMod settings to get. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator whose settings to get. */
    moderator_id: string;
  }): Promise<{
    /** The broadcaster's AutoMod settings. */
    data: {
      /** The broadcaster's ID. */
      broadcaster_id: string;
      /** The moderator's ID. */
      moderator_id: string;
      /**
       * The default AutoMod level, or `null` when individual settings do not match a default
       * level. It is also `null` when AutoMod has not been configured.
       */
      overall_level: number | null;
      /** The AutoMod level for discrimination against disability. */
      disability: number;
      /** The AutoMod level for hostility involving aggression. */
      aggression: number;
      /** The AutoMod level for discrimination based on sexuality, sex, or gender. */
      sexuality_sex_or_gender: number;
      /** The AutoMod level for discrimination against women. */
      misogyny: number;
      /** The AutoMod level for hostility involving name calling or insults. */
      bullying: number;
      /** The AutoMod level for profanity. */
      swearing: number;
      /** The AutoMod level for racial discrimination. */
      race_ethnicity_or_religion: number;
      /** The AutoMod level for sexual content. */
      sex_based_terms: number;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/moderation/automod/settings", params));
  }

  /**
   * Updates a broadcaster's AutoMod settings.
   *
   * Either `overall_level` or one or more individual level fields must be provided;
   * `overall_level` and individual levels are mutually exclusive. Any omitted individual
   * level is set to 0.
   *
   * Authorization:
   * 👤: `moderator:manage:automod_settings`
   * 🤖: app access token with `moderator:manage:automod_settings` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#update-automod-settings
   */
  updateAutoModSettings(
    params: {
      /** The ID of the broadcaster whose AutoMod settings to update. */
      broadcaster_id: string;
      /** The ID of the broadcaster or moderator updating the settings. */
      moderator_id: string;
      /** The default AutoMod level (0–4); mutually exclusive with individual level fields. */
      overall_level?: number;
      /** The AutoMod level for discrimination against disability (0–4). */
      disability?: number;
      /** The AutoMod level for hostility involving aggression (0–4). */
      aggression?: number;
      /** The AutoMod level for discrimination based on sexuality, sex, or gender (0–4). */
      sexuality_sex_or_gender?: number;
      /** The AutoMod level for discrimination against women (0–4). */
      misogyny?: number;
      /** The AutoMod level for hostility involving name calling or insults (0–4). */
      bullying?: number;
      /** The AutoMod level for profanity (0–4). */
      swearing?: number;
      /** The AutoMod level for racial discrimination (0–4). */
      race_ethnicity_or_religion?: number;
      /** The AutoMod level for sexual content (0–4). */
      sex_based_terms?: number;
    } & (
      | {
          /** The default AutoMod level (0–4). */
          overall_level: number;
          /** Must be omitted when `overall_level` is set. */
          disability?: never;
          /** Must be omitted when `overall_level` is set. */
          aggression?: never;
          /** Must be omitted when `overall_level` is set. */
          sexuality_sex_or_gender?: never;
          /** Must be omitted when `overall_level` is set. */
          misogyny?: never;
          /** Must be omitted when `overall_level` is set. */
          bullying?: never;
          /** Must be omitted when `overall_level` is set. */
          swearing?: never;
          /** Must be omitted when `overall_level` is set. */
          race_ethnicity_or_religion?: never;
          /** Must be omitted when `overall_level` is set. */
          sex_based_terms?: never;
        }
      | {
          /** Must be omitted when an individual AutoMod level is set. */
          overall_level?: never;
          /** The AutoMod level for discrimination against disability (0–4). */
          disability: number;
        }
      | {
          /** Must be omitted when an individual AutoMod level is set. */
          overall_level?: never;
          /** The AutoMod level for hostility involving aggression (0–4). */
          aggression: number;
        }
      | {
          /** Must be omitted when an individual AutoMod level is set. */
          overall_level?: never;
          /** The AutoMod level for discrimination based on sexuality, sex, or gender (0–4). */
          sexuality_sex_or_gender: number;
        }
      | {
          /** Must be omitted when an individual AutoMod level is set. */
          overall_level?: never;
          /** The AutoMod level for discrimination against women (0–4). */
          misogyny: number;
        }
      | {
          /** Must be omitted when an individual AutoMod level is set. */
          overall_level?: never;
          /** The AutoMod level for hostility involving name calling or insults (0–4). */
          bullying: number;
        }
      | {
          /** Must be omitted when an individual AutoMod level is set. */
          overall_level?: never;
          /** The AutoMod level for profanity (0–4). */
          swearing: number;
        }
      | {
          /** Must be omitted when an individual AutoMod level is set. */
          overall_level?: never;
          /** The AutoMod level for racial discrimination (0–4). */
          race_ethnicity_or_religion: number;
        }
      | {
          /** Must be omitted when an individual AutoMod level is set. */
          overall_level?: never;
          /** The AutoMod level for sexual content (0–4). */
          sex_based_terms: number;
        }
    ),
  ): Promise<{
    /** The broadcaster's AutoMod settings. */
    data: {
      /** The broadcaster's ID. */
      broadcaster_id: string;
      /** The moderator's ID. */
      moderator_id: string;
      /** The default AutoMod level, or `null` when the broadcaster has set individual levels. */
      overall_level: number | null;
      /** The AutoMod level for discrimination against disability. */
      disability: number;
      /** The AutoMod level for hostility involving aggression. */
      aggression: number;
      /** The AutoMod level for discrimination based on sexuality, sex, or gender. */
      sexuality_sex_or_gender: number;
      /** The AutoMod level for discrimination against women. */
      misogyny: number;
      /** The AutoMod level for hostility involving name calling or insults. */
      bullying: number;
      /** The AutoMod level for profanity. */
      swearing: number;
      /** The AutoMod level for racial discrimination. */
      race_ethnicity_or_religion: number;
      /** The AutoMod level for sexual content. */
      sex_based_terms: number;
    }[];
  }> {
    const { broadcaster_id, moderator_id, ...data } = params;
    return this.client.request("PUT", buildUrl("/moderation/automod/settings", { broadcaster_id, moderator_id }), data);
  }

  /**
   * Gets the users a broadcaster has banned or put in a timeout.
   *
   * Authorization:
   * 👤: `moderation:read` or `moderation:manage:banned_users`
   * 🤖: app access token with `moderation:read` or `moderation:manage:banned_users` granted for `broadcaster_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#get-banned-users
   */
  getBannedUsers(params: {
    /** The ID of the broadcaster whose banned users to get. */
    broadcaster_id: string;
    /**
     * One or more user IDs used to filter the banned users (maximum 100). When set,
     * `first` and `after` are ignored and the pagination object is empty.
     */
    user_id?: string | string[];
    /** The maximum number of items to return per page (1–100, default 20). */
    first?: number;
    /** The cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The users the broadcaster has banned or put in a timeout. */
    data: {
      /** The ID of the banned user. */
      user_id: string;
      /** The banned user's login name. */
      user_login: string;
      /** The banned user's display name. */
      user_name: string;
      /** The UTC date and time when the timeout expires, or an empty string for a permanent ban. */
      expires_at: string;
      /** The UTC date and time when the user was banned. */
      created_at: string;
      /** The reason the user was banned or put in a timeout. */
      reason: string;
      /** The ID of the moderator who banned the user or put them in a timeout. */
      moderator_id: string;
      /** The moderator's login name. */
      moderator_login: string;
      /** The moderator's display name. */
      moderator_name: string;
    }[];
    /** The pagination information for the response. */
    pagination: {
      /** The cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/moderation/banned", params));
  }

  /**
   * Bans a user from a broadcaster's chat room or puts them in a timeout.
   *
   * Authorization:
   * 👤: `moderation:manage:banned_users`
   * 🤖: app access token with `moderation:manage:banned_users` and `user:bot` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#ban-user
   */
  banUser(params: {
    /** The ID of the broadcaster whose chat room the user is being banned from. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator placing the ban or timeout. */
    moderator_id: string;
    /** The user and type of ban to apply. */
    data: {
      /** The ID of the user to ban or put in a timeout. */
      user_id: string;
      /**
       * The timeout duration in seconds (1–1,209,600). Omit it or use 0 for a permanent
       * ban; use 1 to end an existing timeout early.
       */
      duration?: number;
      /** The reason for the ban or timeout (maximum 500 characters). */
      reason?: string;
    };
  }): Promise<{
    /** The users successfully banned or put in a timeout. */
    data: {
      /** The ID of the broadcaster whose chat room the user was banned from. */
      broadcaster_id: string;
      /** The ID of the moderator who placed the ban or timeout. */
      moderator_id: string;
      /** The ID of the user who was banned or put in a timeout. */
      user_id: string;
      /** The UTC date and time when the ban or timeout was placed. */
      created_at: string;
      /** The UTC date and time when the timeout ends, or `null` for a permanent ban. */
      end_time: string | null;
    }[];
  }> {
    const { broadcaster_id, moderator_id, data } = params;
    return this.client.request("POST", buildUrl("/moderation/bans", { broadcaster_id, moderator_id }), { data });
  }

  /**
   * Removes a ban or timeout from a user in a broadcaster's chat room.
   *
   * Authorization:
   * 👤: `moderation:manage:banned_users`
   * 🤖: app access token with `moderation:manage:banned_users` and `user:bot` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#unban-user
   */
  unbanUser(params: {
    /** The ID of the broadcaster whose chat room the user is banned from. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator removing the ban or timeout. */
    moderator_id: string;
    /** The ID of the user whose ban or timeout to remove. */
    user_id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/moderation/bans", params));
  }

  /**
   * Gets a broadcaster's list of blocked words and phrases.
   *
   * Authorization:
   * 👤: `moderator:read:blocked_terms` or `moderator:manage:blocked_terms`
   * 🤖: app access token with `moderator:read:blocked_terms` or `moderator:manage:blocked_terms` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#get-blocked-terms
   */
  getBlockedTerms(params: {
    /** The ID of the broadcaster whose blocked terms to get. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator whose blocked terms to get. */
    moderator_id: string;
    /** The maximum number of items to return per page (1–100, default 20). */
    first?: number;
    /** The cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The broadcaster's blocked terms. */
    data: {
      /** The ID of the broadcaster that owns the blocked-term list. */
      broadcaster_id: string;
      /** The ID of the moderator who added the blocked term. */
      moderator_id: string;
      /** The ID that identifies the blocked term. */
      id: string;
      /** The blocked word or phrase. */
      text: string;
      /** The UTC date and time when the term was blocked. */
      created_at: string;
      /** The UTC date and time when the term was last updated. */
      updated_at: string;
      /** The UTC date and time when the term expires, or `null` if it does not expire. */
      expires_at: string | null;
    }[];
    /** The pagination information for the response. */
    pagination: {
      /** The cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/moderation/blocked_terms", params));
  }

  /**
   * Adds a word or phrase to a broadcaster's blocked-term list.
   *
   * Authorization:
   * 👤: `moderator:manage:blocked_terms`
   * 🤖: app access token with `moderator:manage:blocked_terms` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#add-blocked-term
   */
  addBlockedTerm(params: {
    /** The ID of the broadcaster that owns the blocked-term list. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator adding the term. */
    moderator_id: string;
    /**
     * The word or phrase to block (maximum 500 characters). Excluding spaces and wildcard
     * characters, it must contain at least 2 characters, or 3 if it contains a wildcard.
     * A wildcard (`*`) may appear only at the beginning or end of a word or character set.
     */
    text: string;
  }): Promise<{
    /** The broadcaster's blocked terms. */
    data: {
      /** The ID of the broadcaster that owns the blocked-term list. */
      broadcaster_id: string;
      /** The ID of the moderator who added the blocked term. */
      moderator_id: string;
      /** The ID that identifies the blocked term. */
      id: string;
      /** The blocked word or phrase. */
      text: string;
      /** The UTC date and time when the term was blocked. */
      created_at: string;
      /** The UTC date and time when the term was last updated. */
      updated_at: string;
      /** The UTC date and time when the term expires, or `null` if it does not expire. */
      expires_at: string | null;
    }[];
  }> {
    const { broadcaster_id, moderator_id, ...data } = params;
    return this.client.request("POST", buildUrl("/moderation/blocked_terms", { broadcaster_id, moderator_id }), data);
  }

  /**
   * Removes a word or phrase from a broadcaster's blocked-term list.
   *
   * Authorization:
   * 👤: `moderator:manage:blocked_terms`
   * 🤖: app access token with `moderator:manage:blocked_terms` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#remove-blocked-term
   */
  removeBlockedTerm(params: {
    /** The ID of the broadcaster that owns the blocked-term list. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator removing the term. */
    moderator_id: string;
    /** The ID of the blocked term to remove. */
    id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/moderation/blocked_terms", params));
  }

  /**
   * Gets the channels that a user has moderator privileges in.
   *
   * Authorization:
   * 👤: `user:read:moderated_channels`
   * 🤖: app access token with `user:read:moderated_channels` granted for `user_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#get-moderated-channels
   */
  getModeratedChannels(params: {
    /** The ID of the user whose moderated channels to get. */
    user_id: string;
    /** The maximum number of items to return per page (1–100, default 20). */
    first?: number;
    /** The cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The channels that the user has moderator privileges in. */
    data: {
      /** The ID that uniquely identifies the channel the user can moderate. */
      broadcaster_id: string;
      /** The channel's login name. */
      broadcaster_login: string;
      /** The channel's display name. */
      broadcaster_name: string;
    }[];
    /** The pagination information for the response. */
    pagination: {
      /** The cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/moderation/channels", params));
  }

  /**
   * Removes one chat message or all chat messages from a broadcaster's chat room.
   *
   * Authorization:
   * 👤: `moderator:manage:chat_messages`
   * 🤖: app access token with `moderator:manage:chat_messages` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#delete-chat-messages
   */
  deleteChatMessages(params: {
    /** The ID of the broadcaster whose chat room to remove messages from. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator removing the messages. */
    moderator_id: string;
    /**
     * The ID of the message to remove; omit to remove all messages in the chat room.
     * The message must be less than 6 hours old and must not belong to the broadcaster
     * or another moderator.
     */
    message_id?: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/moderation/chat", params));
  }

  /**
   * Checks whether AutoMod would hold chat messages for review.
   *
   * Per-minute and per-hour limits are 5/50 for normal accounts, 10/100 for affiliates,
   * and 30/300 for partners; every message in the request counts toward them.
   *
   * Authorization:
   * 👤: `moderation:read`
   * 🤖: app access token with `moderation:read` granted for `broadcaster_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#check-automod-status
   */
  checkAutoModStatus(params: {
    /** The ID of the broadcaster whose AutoMod settings and blocked terms to use. */
    broadcaster_id: string;
    /** The messages to check (1–100 messages). */
    data: {
      /**
       * A caller-defined ID used to correlate the message with the response. Use a
       * unique ID for each message; if IDs are duplicated, only the last message is checked.
       */
      msg_id: string;
      /** The chat message to check (maximum 500 characters). */
      msg_text: string;
    }[];
  }): Promise<{
    /** The AutoMod results for the checked messages. */
    data: {
      /** The caller-defined message ID from the request. */
      msg_id: string;
      /** Whether Twitch would approve the message for chat; `false` if it would be held or blocked. */
      is_permitted: boolean;
    }[];
  }> {
    const { broadcaster_id, data } = params;
    return this.client.request("POST", buildUrl("/moderation/enforcements/status", { broadcaster_id }), { data });
  }

  /**
   * Gets the users who have moderator permissions in a broadcaster's channel.
   *
   * Authorization:
   * 👤: `moderation:read` or `channel:manage:moderators`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#get-moderators
   */
  getModerators(params: {
    /** The ID of the broadcaster whose list of moderators to get. */
    broadcaster_id: string;
    /**
     * One or more user IDs used to filter the moderator list (maximum 100). When set,
     * `first` and `after` are ignored and the pagination object is empty.
     */
    user_id?: string | string[];
    /** The maximum number of items to return per page (1–100, default 20). */
    first?: number;
    /** The cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The broadcaster's list of moderators. */
    data: {
      /** The ID of the user who can moderate the broadcaster's channel. */
      user_id: string;
      /** The moderator's login name. */
      user_login: string;
      /** The moderator's display name. */
      user_name: string;
    }[];
    /** The pagination information for the response. */
    pagination: {
      /** The cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/moderation/moderators", params));
  }

  /**
   * Adds a moderator to a broadcaster's channel.
   *
   * A broadcaster may add at most 10 moderators in a 10-second window.
   *
   * Authorization:
   * 👤: `channel:manage:moderators`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#add-channel-moderator
   */
  addChannelModerator(params: {
    /** The ID of the broadcaster that owns the chat room. */
    broadcaster_id: string;
    /** The ID of the user to add as a moderator. */
    user_id: string;
  }): Promise<void> {
    return this.client.request("POST", buildUrl("/moderation/moderators", params));
  }

  /**
   * Removes a moderator from a broadcaster's channel.
   *
   * A broadcaster may remove at most 10 moderators in a 10-second window.
   *
   * Authorization:
   * 👤: `channel:manage:moderators`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#remove-channel-moderator
   */
  removeChannelModerator(params: {
    /** The ID of the broadcaster that owns the chat room. */
    broadcaster_id: string;
    /** The ID of the user to remove as a moderator. */
    user_id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/moderation/moderators", params));
  }

  /**
   * Gets a broadcaster's Shield Mode activation status.
   *
   * Authorization:
   * 👤: `moderator:read:shield_mode` or `moderator:manage:shield_mode`
   * 🤖: app access token with `moderator:read:shield_mode` or `moderator:manage:shield_mode` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#get-shield-mode-status
   */
  getShieldModeStatus(params: {
    /** The ID of the broadcaster whose Shield Mode status to get. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
  }): Promise<{
    /** The broadcaster's Shield Mode status. */
    data: {
      /** Whether Shield Mode is active. */
      is_active: boolean;
      /** The ID of the moderator who last activated Shield Mode, or an empty string. */
      moderator_id: string;
      /** The moderator's login name, or an empty string. */
      moderator_login: string;
      /** The moderator's display name, or an empty string. */
      moderator_name: string;
      /** The UTC date and time when Shield Mode was last activated, or an empty string. */
      last_activated_at: string;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/moderation/shield_mode", params));
  }

  /**
   * Activates or deactivates a broadcaster's Shield Mode.
   *
   * Authorization:
   * 👤: `moderator:manage:shield_mode`
   * 🤖: app access token with `moderator:manage:shield_mode` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#update-shield-mode-status
   */
  updateShieldModeStatus(params: {
    /** The ID of the broadcaster whose Shield Mode to update. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator making the request. */
    moderator_id: string;
    /** Whether to activate Shield Mode. */
    is_active: boolean;
  }): Promise<{
    /** The broadcaster's Shield Mode status. */
    data: {
      /** Whether Shield Mode is active. */
      is_active: boolean;
      /** The ID of the moderator who last activated Shield Mode, or an empty string. */
      moderator_id: string;
      /** The moderator's login name, or an empty string. */
      moderator_login: string;
      /** The moderator's display name, or an empty string. */
      moderator_name: string;
      /** The UTC date and time when Shield Mode was last activated, or an empty string. */
      last_activated_at: string;
    }[];
  }> {
    const { broadcaster_id, moderator_id, ...data } = params;
    return this.client.request("PUT", buildUrl("/moderation/shield_mode", { broadcaster_id, moderator_id }), data);
  }

  /**
   * Adds a suspicious-user status to a chatter in a broadcaster's channel.
   *
   * Authorization:
   * 👤: `moderator:manage:suspicious_users`
   * 🤖: app access token with `moderator:manage:suspicious_users` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#add-suspicious-status-to-chat-user
   */
  addSuspiciousStatusToChatUser(params: {
    /** The ID of the broadcaster whose channel receives the status. */
    broadcaster_id: string;
    /** The ID of the moderator applying the status. */
    moderator_id: string;
    /** The ID of the user receiving the suspicious-user status. */
    user_id: string;
    /** The type of suspicious-user status to apply. */
    status:
      | /** Monitor the user actively for suspicious behavior. */ "ACTIVE_MONITORING"
      | /** Apply heightened restrictions to the user. */ "RESTRICTED";
  }): Promise<{
    /** The suspicious-user status information. */
    data: {
      /** The ID of the user with the suspicious-user status. */
      user_id: string;
      /** The ID of the broadcaster whose channel received the status. */
      broadcaster_id: string;
      /** The ID of the moderator who last changed the status. */
      moderator_id: string;
      /** The UTC date and time when the status was last updated. */
      updated_at: string;
      /** The current suspicious-user status. */
      status:
        | /** The user is actively monitored for suspicious behavior. */ "ACTIVE_MONITORING"
        | /** The user has heightened restrictions applied. */ "RESTRICTED";
      /** The types of suspicious-user treatment that apply to the user. */
      types: (
        | /** The status was manually applied by a moderator. */ "MANUALLY_ADDED"
        | /** Twitch detected the user as a ban evader. */ "DETECTED_BAN_EVADER"
        | /** Twitch detected the user as a suspicious chatter. */ "DETECTED_SUS_CHATTER"
        | /** The user was banned in a shared channel. */ "BANNED_IN_SHARED_CHANNEL"
        | /** Twitch could not determine the suspicious-user type. */ "UNKNOWN_TYPE"
      )[];
    }[];
  }> {
    const { broadcaster_id, moderator_id, ...data } = params;
    return this.client.request(
      "POST",
      buildUrl("/moderation/suspicious_users", { broadcaster_id, moderator_id }),
      data,
    );
  }

  /**
   * Removes a suspicious-user status from a chatter in a broadcaster's channel.
   *
   * Authorization:
   * 👤: `moderator:manage:suspicious_users`
   * 🤖: app access token with `moderator:manage:suspicious_users` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#remove-suspicious-status-from-chat-user
   */
  removeSuspiciousStatusFromChatUser(params: {
    /** The ID of the broadcaster whose channel loses the status. */
    broadcaster_id: string;
    /** The ID of the moderator removing the status. */
    moderator_id: string;
    /** The ID of the user whose suspicious-user status to remove. */
    user_id: string;
  }): Promise<{
    /** The suspicious-user status information. */
    data: {
      /** The ID of the user whose status was removed. */
      user_id: string;
      /** The ID of the broadcaster whose channel lost the status. */
      broadcaster_id: string;
      /** The ID of the moderator who last changed the status. */
      moderator_id: string;
      /** The UTC date and time when the status was last updated. */
      updated_at: string;
      /** The current suspicious-user status. */
      status: /** The user has no suspicious-user treatment. */ "NO_TREATMENT";
      /** The types of suspicious-user treatment that apply to the user. */
      types: (
        | /** The status was manually applied by a moderator. */ "MANUALLY_ADDED"
        | /** Twitch detected the user as a ban evader. */ "DETECTED_BAN_EVADER"
        | /** Twitch detected the user as a suspicious chatter. */ "DETECTED_SUS_CHATTER"
        | /** The user was banned in a shared channel. */ "BANNED_IN_SHARED_CHANNEL"
        | /** Twitch could not determine the suspicious-user type. */ "UNKNOWN_TYPE"
      )[];
    }[];
  }> {
    return this.client.request("DELETE", buildUrl("/moderation/suspicious_users", params));
  }

  /**
   * Gets unban requests for a broadcaster's channel.
   *
   * Authorization:
   * 👤: `moderator:read:unban_requests` or `moderator:manage:unban_requests`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#get-unban-requests
   */
  getUnbanRequests(params: {
    /** The ID of the broadcaster whose channel is receiving unban requests. */
    broadcaster_id: string;
    /**
     * The ID of the broadcaster or moderator making the request. To get the caller's own
     * requests, use the caller's user ID; the response's moderator fields are then `null`.
     */
    moderator_id: string;
    /** The status used to filter the unban requests; the value is case sensitive. */
    status:
      | /** The request has not been resolved. */ "pending"
      | /** The request was approved. */ "approved"
      | /** The request was denied. */ "denied"
      | /** The request was acknowledged by the requesting user. */ "acknowledged"
      | /** The request was canceled by the requesting user. */ "canceled";
    /** The ID of the requesting user used to filter the results. */
    user_id?: string;
    /** The maximum number of items to return per page (1–100, default 20). */
    first?: number;
    /** The cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The unban request information. */
    data: {
      /** The ID of the unban request. */
      id: string;
      /** The ID of the broadcaster whose channel received the request. */
      broadcaster_id: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /**
       * The ID of the moderator who approved or denied the request. For a canceled request,
       * this is the requesting user's ID; it is `null` when unresolved.
       */
      moderator_id: string | null;
      /** The moderator's login name, or `null` when the request is unresolved. */
      moderator_login: string | null;
      /** The moderator's display name, or `null` when the request is unresolved. */
      moderator_name: string | null;
      /** The ID of the user requesting the unban. */
      user_id: string;
      /** The requesting user's login name. */
      user_login: string;
      /** The requesting user's display name. */
      user_name: string;
      /** The text of the requesting user's unban request. */
      text: string;
      /** The current status of the unban request. */
      status:
        | /** The request has not been resolved. */ "pending"
        | /** The request was approved. */ "approved"
        | /** The request was denied. */ "denied"
        | /** The request was acknowledged by the requesting user. */ "acknowledged"
        | /** The request was canceled by the requesting user. */ "canceled";
      /** The UTC date and time when the request was created. */
      created_at: string;
      /** The UTC date and time when the request was resolved, or `null` if unresolved. */
      resolved_at: string | null;
      /** The resolver's explanation, or `null` if unresolved. */
      resolution_text: string | null;
    }[];
    /** The pagination information for the response. */
    pagination: {
      /** The cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/moderation/unban_requests", params));
  }

  /**
   * Resolves an unban request by approving or denying it.
   *
   * Authorization:
   * 👤: `moderator:manage:unban_requests`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#resolve-unban-requests
   */
  resolveUnbanRequest(params: {
    /** The ID of the broadcaster whose channel received the unban request. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator resolving the request. */
    moderator_id: string;
    /** The ID of the unban request to resolve. */
    unban_request_id: string;
    /** The resolution to apply to the unban request. */
    status: /** Approve the unban request. */ "approved" | /** Deny the unban request. */ "denied";
    /** The resolver's explanation for the decision (maximum 500 characters). */
    resolution_text?: string;
  }): Promise<{
    /** The unban request information. */
    data: {
      /** The ID of the unban request. */
      id: string;
      /** The ID of the broadcaster whose channel received the request. */
      broadcaster_id: string;
      /** The broadcaster's login name; empty if the unban request belongs to another broadcaster. */
      broadcaster_login: string;
      /** The broadcaster's display name; empty if the unban request belongs to another broadcaster. */
      broadcaster_name: string;
      /** The ID of the moderator who approved or denied the request, or `null` if unresolved. */
      moderator_id: string | null;
      /** The moderator's login name, or `null` when the request is unresolved. */
      moderator_login: string | null;
      /** The moderator's display name, or `null` when the request is unresolved. */
      moderator_name: string | null;
      /** The ID of the user requesting the unban. */
      user_id: string;
      /** The requesting user's login name. */
      user_login: string;
      /** The requesting user's display name. */
      user_name: string;
      /** The text of the requesting user's unban request. */
      text: string;
      /** The current status of the unban request. */
      status:
        | /** The request was approved. */ "approved"
        | /** The request was denied. */ "denied"
        | /** The request remains pending because the user could not be unbanned. */ "pending";
      /** The UTC date and time when the request was created. */
      created_at: string;
      /** The UTC date and time when the request was resolved, or `null` if unresolved. */
      resolved_at: string | null;
      /** The resolver's explanation, or `null` if unresolved. */
      resolution_text: string | null;
    }[];
  }> {
    return this.client.request("PATCH", buildUrl("/moderation/unban_requests", params));
  }

  /**
   * Warns a user in a broadcaster's chat room.
   *
   * Authorization:
   * 👤: `moderator:manage:warnings`
   * 🤖: app access token with `moderator:manage:warnings` granted for `moderator_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/moderation/#warn-chat-user
   */
  warnChatUser(params: {
    /** The ID of the broadcaster whose chat room receives the warning. */
    broadcaster_id: string;
    /** The ID of the broadcaster or moderator requesting the warning. */
    moderator_id: string;
    /** The user and reason for the warning. */
    data: {
      /** The ID of the user to warn. */
      user_id: string;
      /** The custom reason for the warning (maximum 500 characters). */
      reason: string;
    };
  }): Promise<{
    /** The warning information. */
    data: {
      /** The ID of the broadcaster whose chat room received the warning. */
      broadcaster_id: string;
      /** The ID of the user who was warned. */
      user_id: string;
      /** The ID of the moderator who applied the warning. */
      moderator_id: string;
      /** The reason provided for the warning. */
      reason: string;
    }[];
  }> {
    const { broadcaster_id, moderator_id, data } = params;
    return this.client.request("POST", buildUrl("/moderation/warnings", { broadcaster_id, moderator_id }), { data });
  }
}
