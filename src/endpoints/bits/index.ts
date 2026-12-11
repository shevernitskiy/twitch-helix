import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Bits API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/bits/
 */
export class Bits extends Endpoint {
  /**
   * Gets the Bits leaderboard for the authenticated broadcaster.
   *
   * Authorization:
   * 👤: `bits:read`
   *
   * @see https://dev.twitch.tv/docs/api/reference/bits/#get-bits-leaderboard
   */
  getBitsLeaderboard(
    params?:
      | {
          /** The number of results to return. The minimum is 1 and the maximum is 100. The default is 10. */
          count?: number;
          /** The aggregation period isn't specified. */
          period?: never;
          /** The start date isn't allowed without an aggregation period. */
          started_at?: never;
          /** An ID that identifies a user that cheered Bits in the channel. */
          user_id?: string;
        }
      | {
          /** The number of results to return. The minimum is 1 and the maximum is 100. The default is 10. */
          count?: number;
          /** The lifetime of the broadcaster's channel. */
          period: "all";
          /** The start date, in RFC3339 format. It is ignored when `period` is `all`. */
          started_at?: string;
          /** An ID that identifies a user that cheered Bits in the channel. */
          user_id?: string;
        }
      | {
          /** The number of results to return. The minimum is 1 and the maximum is 100. The default is 10. */
          count?: number;
          /** The time period over which data is aggregated. */
          period: "day" | "week" | "month" | "year";
          /** The start date, in RFC3339 format, used to determine the aggregation period. */
          started_at: string;
          /** An ID that identifies a user that cheered Bits in the channel. */
          user_id?: string;
        },
  ): Promise<{
    /** A list of leaderboard leaders, returned in rank order by how much they cheered. */
    data: {
      /** ID that identifies the user on the leaderboard. */
      user_id: string;
      /** User's login name. */
      user_login: string;
      /** User's display name. */
      user_name: string;
      /** User's position on the leaderboard. */
      rank: number;
      /** Number of Bits the user has cheered. */
      score: number;
    }[];
    /** Reporting window's start and end dates. */
    date_range: {
      /** Reporting window's start date. */
      started_at: string;
      /** Reporting window's end date. */
      ended_at: string;
    };
    /** Number of ranked users in `data`. */
    total: number;
  }> {
    return this.client.request("GET", buildUrl("/bits/leaderboard", params));
  }

  /**
   * Gets Cheermotes that users can use to cheer Bits in any Bits-enabled channel.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/bits/#get-cheermotes
   */
  getCheermotes(params?: {
    /**
     * The ID of the broadcaster whose custom Cheermotes to include.
     * If omitted, the response contains only global Cheermotes.
     */
    broadcaster_id?: string;
  }): Promise<{
    /** The list of Cheermotes, in ascending order by the `order` field. */
    data: {
      /** Name portion of the Cheermote string. */
      prefix: string;
      /** Tier levels supported by the Cheermote. */
      tiers: {
        /** Minimum number of Bits required for this tier. */
        min_bits: number;
        /** The tier level. */
        id: "1" | "100" | "500" | "1000" | "5000" | "10000" | "100000";
        /** Hex color associated with the tier. */
        color: string;
        /** The animated and static image sets for the Cheermote, keyed by theme, then format, then size. */
        images: {
          /** The image sets to use on a dark background. */
          dark: {
            /** The animated GIF image set, keyed by size. */
            animated: {
              /** The URL of the 1x image. */
              "1": string;
              /** The URL of the 1.5x image. */
              "1.5": string;
              /** The URL of the 2x image. */
              "2": string;
              /** The URL of the 3x image. */
              "3": string;
              /** The URL of the 4x image. */
              "4": string;
            };
            /** The static PNG image set, keyed by size. */
            static: {
              /** The URL of the 1x image. */
              "1": string;
              /** The URL of the 1.5x image. */
              "1.5": string;
              /** The URL of the 2x image. */
              "2": string;
              /** The URL of the 3x image. */
              "3": string;
              /** The URL of the 4x image. */
              "4": string;
            };
          };
          /** The image sets to use on a light background. */
          light: {
            /** The animated GIF image set, keyed by size. */
            animated: {
              /** The URL of the 1x image. */
              "1": string;
              /** The URL of the 1.5x image. */
              "1.5": string;
              /** The URL of the 2x image. */
              "2": string;
              /** The URL of the 3x image. */
              "3": string;
              /** The URL of the 4x image. */
              "4": string;
            };
            /** The static PNG image set, keyed by size. */
            static: {
              /** The URL of the 1x image. */
              "1": string;
              /** The URL of the 1.5x image. */
              "1.5": string;
              /** The URL of the 2x image. */
              "2": string;
              /** The URL of the 3x image. */
              "3": string;
              /** The URL of the 4x image. */
              "4": string;
            };
          };
        };
        /** Whether users can cheer at this tier. */
        can_cheer: boolean;
        /** Whether the tier is shown in the Bits card. */
        show_in_bits_card: boolean;
      }[];
      /** Cheermote type. */
      type: "global_first_party" | "global_third_party" | "channel_custom" | "display_only" | "sponsored";
      /** Order in which the Cheermote appears in the Bits card. */
      order: number;
      /** RFC3339 timestamp of the last update. */
      last_updated: string;
      /** Whether the Cheermote provides a charitable contribution match. */
      is_charitable: boolean;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/bits/cheermotes", params));
  }

  /**
   * Gets Custom Power-ups created by the specified broadcaster.
   * A channel may offer a maximum of 50 Custom Power-ups, including disabled ones.
   *
   * Authorization:
   * 👤: `bits:read` or `channel:manage:power_ups`
   * 🤖: app access token with `bits:read` or `channel:manage:power_ups` granted for `broadcaster_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/bits/#get-custom-power-up
   */
  getCustomPowerUps(params: {
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /**
     * Custom Power-up IDs to filter by. You may specify a maximum of 50 IDs; duplicate IDs are ignored.
     */
    id?: string | string[];
    /**
     * Whether to return only Custom Power-ups that the app identified by the Client-Id header may manage.
     * The default is `false`.
     */
    only_manageable_rewards?: boolean;
  }): Promise<{
    /** A list of the broadcaster's Custom Power-ups, in ascending order by ID. */
    data: {
      /** ID that uniquely identifies the broadcaster. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** ID that uniquely identifies the Custom Power-up. */
      id: string;
      /** Custom Power-up title. */
      title: string;
      /** Prompt shown to the viewer when redeeming the Custom Power-up. */
      prompt: string;
      /** Amount of Bits for the Custom Power-up. */
      bits: number;
      /** Custom images, or `null` if none were uploaded. */
      image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      } | null;
      /** Default images for the Custom Power-up. */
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
      /** Whether the Custom Power-up is enabled. */
      is_enabled: boolean;
      /** Whether the user must enter information when redeeming the Custom Power-up. */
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
      /** Global cooldown settings. */
      global_cooldown_setting: {
        /** Whether the cooldown is enabled. */
        is_enabled: boolean;
        /** Cooldown period in seconds. */
        global_cooldown_seconds: number;
      };
      /** Whether the Custom Power-up is paused. */
      is_paused: boolean;
      /** Whether the Custom Power-up is in stock. */
      is_in_stock: boolean;
      /**
       * The number of redemptions redeemed during the current live stream.
       * This is `null` if the broadcaster's stream isn't live or the per-stream limit isn't enabled.
       */
      redemptions_redeemed_current_stream: number | null;
      /** The timestamp of when the cooldown period expires. This is `null` if the Custom Power-up isn't in a cooldown state. */
      cooldown_expires_at: string | null;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/bits/custom_power_ups", params));
  }

  /**
   * Creates a Custom Power-up in the broadcaster's channel.
   * A channel may offer a maximum of 50 Custom Power-ups, including disabled ones.
   *
   * Authorization:
   * 👤: `channel:manage:power_ups`
   * 🤖: app access token with `channel:manage:power_ups` granted for `broadcaster_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/bits/#create-custom-power-up
   */
  createCustomPowerUp(params: {
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /**
     * The Custom Power-up's title. It may contain at most 45 characters and must be unique
     * (case-insensitive) among the broadcaster's Custom Power-ups.
     */
    title: string;
    /** The number of Bits a viewer uses to redeem the Custom Power-up. The minimum is 10 and the maximum is 10,000. */
    bits: number;
    /** The prompt shown to viewers when they redeem the Custom Power-up. Specify it when `is_user_input_required` is `true`. At most 200 characters. */
    prompt?: string;
    /** Whether the Custom Power-up is enabled. The default is `true`. */
    is_enabled?: boolean;
    /** The background color in Hex format. An omitted or empty value selects a random color. */
    background_color?: string;
    /** Whether users must enter information when redeeming the Custom Power-up. The default is `false`. */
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
    /** The cooldown period in seconds. Applied only when `is_global_cooldown_enabled` is `true`; the minimum is 1 and the maximum is 604,800. */
    global_cooldown_seconds?: number;
  }): Promise<{
    /** A list containing the Custom Power-up that was created. */
    data: {
      /** ID that uniquely identifies the broadcaster. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** ID that uniquely identifies the Custom Power-up. */
      id: string;
      /** Custom Power-up title. */
      title: string;
      /** Prompt shown to the viewer when redeeming the Custom Power-up. */
      prompt: string;
      /** Amount of Bits for the Custom Power-up. */
      bits: number;
      /** Custom images, or `null` if none were uploaded. */
      image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      } | null;
      /** Default images for the Custom Power-up. */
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
      /** Whether the Custom Power-up is enabled. */
      is_enabled: boolean;
      /** Whether the user must enter information when redeeming the Custom Power-up. */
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
      /** Global cooldown settings. */
      global_cooldown_setting: {
        /** Whether the cooldown is enabled. */
        is_enabled: boolean;
        /** Cooldown period in seconds. */
        global_cooldown_seconds: number;
      };
      /** Whether the Custom Power-up is paused. */
      is_paused: boolean;
      /** Whether the Custom Power-up is in stock. */
      is_in_stock: boolean;
      /**
       * The number of redemptions redeemed during the current live stream.
       * This is `null` if the broadcaster's stream isn't live or the per-stream limit isn't enabled.
       */
      redemptions_redeemed_current_stream: number | null;
      /** The timestamp of when the cooldown period expires. This is `null` if the Custom Power-up isn't in a cooldown state. */
      cooldown_expires_at: string | null;
    }[];
  }> {
    const { broadcaster_id, ...data } = params;
    return this.client.request("POST", buildUrl("/bits/custom_power_ups", { broadcaster_id }), data);
  }

  /**
   * Updates a Custom Power-up. Only the app that created the Custom Power-up may update it,
   * and the request body should contain only the fields being updated.
   *
   * Each limit setting is updated as a pair: `is_max_per_stream_enabled` with `max_per_stream`,
   * `is_max_per_user_per_stream_enabled` with `max_per_user_per_stream`, and
   * `is_global_cooldown_enabled` with `global_cooldown_seconds`.
   *
   * Authorization:
   * 👤: `channel:manage:power_ups`
   * 🤖: app access token with `channel:manage:power_ups` granted for `broadcaster_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/bits/#update-custom-power-up
   */
  updateCustomPowerUp(params: {
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /** Custom Power-up ID. */
    id: string;
    /** Whether the Custom Power-up is paused. */
    is_paused?: boolean;
    /**
     * The Custom Power-up's title. It may contain at most 45 characters and must be unique
     * (case-insensitive) among the broadcaster's Custom Power-ups.
     */
    title?: string;
    /** The number of Bits a viewer uses to redeem the Custom Power-up. The minimum is 10 and the maximum is 10,000. */
    bits?: number;
    /** The prompt shown to viewers when they redeem the Custom Power-up. At most 200 characters. */
    prompt?: string;
    /** Whether the Custom Power-up is enabled. */
    is_enabled?: boolean;
    /** The background color in Hex format. */
    background_color?: string;
    /** Whether users must enter information when redeeming the Custom Power-up. */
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
    /** The cooldown period in seconds. The minimum is 1 and the maximum is 604,800. */
    global_cooldown_seconds?: number;
  }): Promise<{
    /** A list containing the Custom Power-up that was updated. */
    data: {
      /** ID that uniquely identifies the broadcaster. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** ID that uniquely identifies the Custom Power-up. */
      id: string;
      /** Custom Power-up title. */
      title: string;
      /** Prompt shown to the viewer when redeeming the Custom Power-up. */
      prompt: string;
      /** Amount of Bits for the Custom Power-up. */
      bits: number;
      /** Custom images, or `null` if none were uploaded. */
      image: {
        /** URL to a small version of the image. */
        url_1x: string;
        /** URL to a medium version of the image. */
        url_2x: string;
        /** URL to a large version of the image. */
        url_4x: string;
      } | null;
      /** Default images for the Custom Power-up. */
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
      /** Whether the Custom Power-up is enabled. */
      is_enabled: boolean;
      /** Whether the user must enter information when redeeming the Custom Power-up. */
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
      /** Global cooldown settings. */
      global_cooldown_setting: {
        /** Whether the cooldown is enabled. */
        is_enabled: boolean;
        /** Cooldown period in seconds. */
        global_cooldown_seconds: number;
      };
      /** Whether the Custom Power-up is paused. */
      is_paused: boolean;
      /** Whether the Custom Power-up is in stock. */
      is_in_stock: boolean;
      /**
       * The number of redemptions redeemed during the current live stream.
       * This is `null` if the broadcaster's stream isn't live or the per-stream limit isn't enabled.
       */
      redemptions_redeemed_current_stream: number | null;
      /** The timestamp of when the cooldown period expires. This is `null` if the Custom Power-up isn't in a cooldown state. */
      cooldown_expires_at: string | null;
    }[];
  }> {
    const { broadcaster_id, id, ...data } = params;
    return this.client.request("PATCH", buildUrl("/bits/custom_power_ups", { broadcaster_id, id }), data);
  }

  /**
   * Deletes a Custom Power-up. Only the app that created the Custom Power-up may delete it.
   * If the Custom Power-up is currently available on the channel, it's removed.
   *
   * Authorization:
   * 👤: `channel:manage:power_ups`
   * 🤖: app access token with `channel:manage:power_ups` granted for `broadcaster_id`
   *
   * @see https://dev.twitch.tv/docs/api/reference/bits/#delete-custom-power-up
   */
  deleteCustomPowerUp(params: {
    /** Broadcaster ID (must match the token user). */
    broadcaster_id: string;
    /** Custom Power-up ID. */
    id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/bits/custom_power_ups", params));
  }

  /**
   * Gets an extension's list of transactions.
   *
   * Authorization:
   * 🤖: no scopes (requires an app access token)
   *
   * @see https://dev.twitch.tv/docs/api/reference/bits/#get-extension-transactions
   */
  getExtensionTransactions(params: {
    /** Extension ID whose transactions to retrieve. */
    extension_id: string;
    /**
     * Transaction IDs to filter by. You may specify a maximum of 100 IDs; IDs that weren't found are ignored.
     */
    id?: string | string[];
    /** Maximum number of transactions per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The list of transactions. */
    data: {
      /** ID that identifies the transaction. */
      id: string;
      /** RFC3339 timestamp of the transaction. */
      timestamp: string;
      /** ID of the broadcaster whose channel hosted the purchase. */
      broadcaster_id: string;
      /** Broadcaster's login name. */
      broadcaster_login: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** ID of the user who purchased the product. */
      user_id: string;
      /** User's login name. */
      user_login: string;
      /** User's display name. */
      user_name: string;
      /** Transaction type. */
      product_type: "BITS_IN_EXTENSION";
      /** Details about the digital product. */
      product_data: {
        /** ID that identifies the digital product. */
        sku: string;
        /** The product domain, set to `twitch.ext.` followed by the extension ID. */
        domain: string;
        /** Details about the digital product's cost. */
        cost: {
          /** The amount exchanged for the digital product. */
          amount: number;
          /** The type of currency exchanged. */
          type: "bits";
        };
        /** Whether the product is in development and cannot be exchanged. */
        inDevelopment: boolean;
        /** The name of the digital product. */
        displayName: string;
        /** The product expiration timestamp. This field is always empty because only unexpired products may be purchased. */
        expiration: string;
        /** Whether the data was broadcast to all instances of the extension. */
        broadcast: boolean;
      };
    }[];
    /**
     * Information used to page through the results.
     * This object is omitted when there are no more pages or when filtering by `id`.
     */
    pagination?: {
      /** Cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/extensions/transactions", params));
  }
}
