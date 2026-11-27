import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Channel Points API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/channel-points/
 */
export class ChannelPoints extends Endpoint {
  /**
   * Gets a broadcaster's custom rewards.
   *
   * Authorization:
   * 👤: `channel:read:redemptions` or `channel:manage:redemptions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channel-points/#get-custom-reward
   */
  getCustomReward(params: {
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /** Reward IDs to filter by. You may specify a maximum of 50 IDs; duplicate IDs are ignored. */
    id?: string | string[];
    /**
     * Whether to return only rewards that the app identified by the Client-Id header may manage.
     * The default is `false`.
     */
    only_manageable_rewards?: boolean;
  }): Promise<{
    /** A list of the broadcaster's custom rewards, in ascending order by ID. */
    data: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** Reward ID. */
      id: string;
      /** Reward title. */
      title: string;
      /** Prompt shown to viewers when user input is required. */
      prompt: string;
      /** Reward cost in Channel Points. */
      cost: number;
      /** Custom reward images, or `null` if none were uploaded. */
      image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      } | null;
      /** Default reward images. */
      default_image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      };
      /** Background color in Hex format. */
      background_color: string;
      /** Whether the reward is enabled. */
      is_enabled: boolean;
      /** Whether viewers must enter information when redeeming the reward. */
      is_user_input_required: boolean;
      /** Per-stream redemption limit settings. */
      max_per_stream_setting: {
        /** Whether the limit is enabled. */
        is_enabled: boolean;
        /** Maximum number of redemptions per live stream. */
        max_per_stream: number;
      };
      /** Per-user, per-stream redemption limit settings. */
      max_per_user_per_stream_setting: {
        /** Whether the limit is enabled. */
        is_enabled: boolean;
        /** Maximum number of redemptions per user per live stream. */
        max_per_user_per_stream: number;
      };
      /** Global redemption cooldown settings. */
      global_cooldown_setting: {
        /** Whether the cooldown is enabled. */
        is_enabled: boolean;
        /** Cooldown period in seconds. */
        global_cooldown_seconds: number;
      };
      /** Whether the reward is paused. */
      is_paused: boolean;
      /** Whether the reward is in stock. */
      is_in_stock: boolean;
      /** Whether redemptions are fulfilled without entering the request queue. */
      should_redemptions_skip_request_queue: boolean;
      /**
       * The number of redemptions redeemed during the current live stream.
       * This is `null` if the broadcaster's stream isn't live or the per-stream limit isn't enabled.
       */
      redemptions_redeemed_current_stream: number | null;
      /** The timestamp of when the cooldown period expires. This is `null` if the reward isn't in a cooldown state. */
      cooldown_expires_at: string | null;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/channel_points/custom_rewards", params));
  }

  /**
   * Creates a custom reward in the broadcaster's channel.
   *
   * Authorization:
   * 👤: `channel:manage:redemptions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channel-points/#create-custom-rewards
   */
  createCustomReward(params: {
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /**
     * The reward's title. It may contain at most 45 characters and must be unique
     * (case-insensitive) among the broadcaster's rewards.
     */
    title: string;
    /** The reward's cost in Channel Points. The minimum is 1 and the maximum is 1,000,000,000. */
    cost: number;
    /** The prompt shown to viewers when they redeem the reward. Specify it when `is_user_input_required` is `true`. */
    prompt?: string;
    /** Whether the reward is enabled. The default is `true`. */
    is_enabled?: boolean;
    /** The background color in Hex format. An omitted or empty value selects a random color. */
    background_color?: string;
    /** Whether users must enter information when redeeming the reward. The default is `false`. */
    is_user_input_required?: boolean;
    /** Whether to limit redemptions per live stream. The default is `false`. */
    is_max_per_stream_enabled?: boolean;
    /** The maximum number of redemptions per live stream. Applied only when `is_max_per_stream_enabled` is `true`; the minimum is 1. */
    max_per_stream?: number;
    /** Whether to limit redemptions per user per live stream. The default is `false`. */
    is_max_per_user_per_stream_enabled?: boolean;
    /** The maximum number of redemptions per user per live stream. Applied only when `is_max_per_user_per_stream_enabled` is `true`; the minimum is 1. */
    max_per_user_per_stream?: number;
    /** Whether to apply a cooldown period between redemptions. The default is `false`. */
    is_global_cooldown_enabled?: boolean;
    /** The cooldown period in seconds. Applied only when `is_global_cooldown_enabled` is `true`; the minimum is 1, or 60 to show it in the Twitch UX. */
    global_cooldown_seconds?: number;
    /** Whether redemptions are set to `FULFILLED` immediately. The default is `false`. */
    should_redemptions_skip_request_queue?: boolean;
  }): Promise<{
    /** A list containing the custom reward. */
    data: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** Reward ID. */
      id: string;
      /** Reward title. */
      title: string;
      /** Prompt shown to viewers when user input is required. */
      prompt: string;
      /** Reward cost in Channel Points. */
      cost: number;
      /** Custom reward images, or `null` if none were uploaded. */
      image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      } | null;
      /** Default reward images. */
      default_image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      };
      /** Background color in Hex format. */
      background_color: string;
      /** Whether the reward is enabled. */
      is_enabled: boolean;
      /** Whether viewers must enter information when redeeming the reward. */
      is_user_input_required: boolean;
      /** Per-stream redemption limit settings. */
      max_per_stream_setting: {
        /** Whether the limit is enabled. */
        is_enabled: boolean;
        /** Maximum number of redemptions per live stream. */
        max_per_stream: number;
      };
      /** Per-user, per-stream redemption limit settings. */
      max_per_user_per_stream_setting: {
        /** Whether the limit is enabled. */
        is_enabled: boolean;
        /** Maximum number of redemptions per user per live stream. */
        max_per_user_per_stream: number;
      };
      /** Global redemption cooldown settings. */
      global_cooldown_setting: {
        /** Whether the cooldown is enabled. */
        is_enabled: boolean;
        /** Cooldown period in seconds. */
        global_cooldown_seconds: number;
      };
      /** Whether the reward is paused. */
      is_paused: boolean;
      /** Whether the reward is in stock. */
      is_in_stock: boolean;
      /** Whether redemptions are fulfilled without entering the request queue. */
      should_redemptions_skip_request_queue: boolean;
      /**
       * The number of redemptions redeemed during the current live stream.
       * This is `null` if the broadcaster's stream isn't live or the per-stream limit isn't enabled.
       */
      redemptions_redeemed_current_stream: number | null;
      /** The timestamp of when the cooldown period expires. This is `null` if the reward isn't in a cooldown state. */
      cooldown_expires_at: string | null;
    }[];
  }> {
    const { broadcaster_id, ...data } = params;
    return this.client.request("POST", buildUrl("/channel_points/custom_rewards", { broadcaster_id }), data);
  }

  /**
   * Updates a custom reward.
   *
   * Each limit setting is updated as a pair: `is_max_per_stream_enabled` with `max_per_stream`,
   * `is_max_per_user_per_stream_enabled` with `max_per_user_per_stream`, and
   * `is_global_cooldown_enabled` with `global_cooldown_seconds`.
   *
   * Authorization:
   * 👤: `channel:manage:redemptions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channel-points/#update-custom-reward
   */
  updateCustomReward(params: {
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /** Reward ID. */
    id: string;
    /**
     * The reward's title. It may contain at most 45 characters and must be unique
     * (case-insensitive) among the broadcaster's rewards.
     */
    title?: string;
    /** The prompt shown to viewers when they redeem the reward. An empty or whitespace-only value leaves the current prompt unchanged. */
    prompt?: string;
    /** The reward's cost in Channel Points. The minimum is 1 and the maximum is 1,000,000,000. */
    cost?: number;
    /** The background color in Hex format. */
    background_color?: string;
    /** Whether the reward is enabled. */
    is_enabled?: boolean;
    /** Whether users must enter information when redeeming the reward. */
    is_user_input_required?: boolean;
    /** Whether to limit redemptions per live stream. Specify this with `max_per_stream`. */
    is_max_per_stream_enabled?: boolean;
    /** The maximum number of redemptions per live stream. The minimum is 1. */
    max_per_stream?: number;
    /** Whether to limit redemptions per user per live stream. Specify this with `max_per_user_per_stream`. */
    is_max_per_user_per_stream_enabled?: boolean;
    /** The maximum number of redemptions per user per live stream. The minimum is 1. */
    max_per_user_per_stream?: number;
    /** Whether to apply a cooldown period between redemptions. Specify this with `global_cooldown_seconds`. */
    is_global_cooldown_enabled?: boolean;
    /** The cooldown period in seconds. The minimum is 1, or 60 to show it in the Twitch UX. */
    global_cooldown_seconds?: number;
    /** Whether to pause the reward. */
    is_paused?: boolean;
    /** Whether redemptions are set to `FULFILLED` immediately. */
    should_redemptions_skip_request_queue?: boolean;
  }): Promise<{
    /** A list containing the custom reward. */
    data: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** Reward ID. */
      id: string;
      /** Reward title. */
      title: string;
      /** Prompt shown to viewers when user input is required. */
      prompt: string;
      /** Reward cost in Channel Points. */
      cost: number;
      /** Custom reward images, or `null` if none were uploaded. */
      image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      } | null;
      /** Default reward images. */
      default_image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      };
      /** Background color in Hex format. */
      background_color: string;
      /** Whether the reward is enabled. */
      is_enabled: boolean;
      /** Whether viewers must enter information when redeeming the reward. */
      is_user_input_required: boolean;
      /** Per-stream redemption limit settings. */
      max_per_stream_setting: {
        /** Whether the limit is enabled. */
        is_enabled: boolean;
        /** Maximum number of redemptions per live stream. */
        max_per_stream: number;
      };
      /** Per-user, per-stream redemption limit settings. */
      max_per_user_per_stream_setting: {
        /** Whether the limit is enabled. */
        is_enabled: boolean;
        /** Maximum number of redemptions per user per live stream. */
        max_per_user_per_stream: number;
      };
      /** Global redemption cooldown settings. */
      global_cooldown_setting: {
        /** Whether the cooldown is enabled. */
        is_enabled: boolean;
        /** Cooldown period in seconds. */
        global_cooldown_seconds: number;
      };
      /** Whether the reward is paused. */
      is_paused: boolean;
      /** Whether the reward is in stock. */
      is_in_stock: boolean;
      /** Whether redemptions are fulfilled without entering the request queue. */
      should_redemptions_skip_request_queue: boolean;
      /**
       * The number of redemptions redeemed during the current live stream.
       * This is `null` if the broadcaster's stream isn't live or the per-stream limit isn't enabled.
       */
      redemptions_redeemed_current_stream: number | null;
      /** The timestamp of when the cooldown period expires. This is `null` if the reward isn't in a cooldown state. */
      cooldown_expires_at: string | null;
    }[];
  }> {
    const { broadcaster_id, id, ...data } = params;
    return this.client.request("PATCH", buildUrl("/channel_points/custom_rewards", { broadcaster_id, id }), data);
  }

  /**
   * Deletes a custom reward.
   *
   * Authorization:
   * 👤: `channel:manage:redemptions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channel-points/#delete-custom-reward
   */
  deleteCustomReward(params: {
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /** Reward ID. */
    id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/channel_points/custom_rewards", params));
  }

  /**
   * Gets redemptions for a custom reward.
   *
   * Authorization:
   * 👤: `channel:read:redemptions` or `channel:manage:redemptions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channel-points/#get-custom-reward-redemption
   */
  getCustomRewardRedemption(
    params: {
      /** Broadcaster ID (must match the token user). */
      broadcaster_id: string;
      /** Reward ID. */
      reward_id: string;
      /** The order to sort redemptions by. The default is `OLDEST`. */
      sort?: "OLDEST" | "NEWEST";
      /** The maximum number of redemptions per page. The minimum is 1, the maximum is 50, and the default is 20. */
      first?: number;
      /** Cursor used to get the next page of results. */
      after?: string;
    } & (
      | {
          /**
           * Redemption IDs to filter by. You may specify a maximum of 50 IDs; duplicate IDs are ignored.
           * When specified, `status`, `sort`, `first`, and `after` don't apply and `pagination` is omitted.
           */
          id: string | string[];
          /** The status of redemptions to return. It is ignored when `id` is specified. */
          status?: "CANCELED" | "FULFILLED" | "UNFULFILLED";
        }
      | {
          /** Redemption IDs aren't specified when filtering by status. */
          id?: never;
          /** The status of redemptions to return. */
          status: "CANCELED" | "FULFILLED" | "UNFULFILLED";
        }
    ),
  ): Promise<{
    /** The list of redemptions for the specified reward. */
    data: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** Redemption ID. */
      id: string;
      /** Redeeming user's login name. */
      user_login: string;
      /** Redeeming user's ID. */
      user_id: string;
      /** Redeeming user's display name. */
      user_name: string;
      /** Text entered by the user when redeeming the reward. */
      user_input: string;
      /** Redemption status. */
      status: "CANCELED" | "FULFILLED" | "UNFULFILLED";
      /** Timestamp when the reward was redeemed. */
      redeemed_at: string;
      /** Redeemed reward. */
      reward: {
        /** Reward ID. */
        id: string;
        /** Reward title. */
        title: string;
        /** Reward prompt. */
        prompt: string;
        /** Reward cost in Channel Points. */
        cost: number;
      };
    }[];
    /**
     * Information used to page through the results.
     * This object is omitted when filtering by `id` and is empty when the page contains no redemptions.
     */
    pagination?: {
      /** The cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/channel_points/custom_rewards/redemptions", params));
  }

  /**
   * Updates one or more redemption statuses.
   *
   * Authorization:
   * 👤: `channel:manage:redemptions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/channel-points/#update-redemption-status
   */
  updateRedemptionStatus(params: {
    /** The IDs of the redemptions to update. You may specify a maximum of 50 IDs. */
    id: string | string[];
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /** Reward ID. */
    reward_id: string;
    /** New redemption status. */
    status: "CANCELED" | "FULFILLED";
  }): Promise<{
    /** The list of redemptions that were updated. */
    data: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** Redemption ID. */
      id: string;
      /** Redeeming user's ID. */
      user_id: string;
      /** Redeeming user's display name. */
      user_name: string;
      /** Redeeming user's login name. */
      user_login: string;
      /** Redeemed reward. */
      reward: {
        /** Reward ID. */
        id: string;
        /** Reward title. */
        title: string;
        /** Reward prompt. */
        prompt: string;
        /** Reward cost in Channel Points. */
        cost: number;
      };
      /** Text entered by the user when redeeming the reward. */
      user_input: string;
      /** Redemption status. */
      status: "CANCELED" | "FULFILLED" | "UNFULFILLED";
      /** Timestamp when the reward was redeemed. */
      redeemed_at: string;
    }[];
  }> {
    const { id, broadcaster_id, reward_id, status } = params;
    return this.client.request(
      "PATCH",
      buildUrl("/channel_points/custom_rewards/redemptions", { id, broadcaster_id, reward_id }),
      { status },
    );
  }
}
