import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Subscriptions API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/subscriptions/
 */
export class Subscriptions extends Endpoint {
  /**
   * Gets a list of users that subscribe to the specified broadcaster.
   *
   * Authorization:
   * 🤖: `channel:read:subscriptions` (only accessible to Twitch Extensions)
   * 👤: `channel:read:subscriptions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/subscriptions/#get-broadcaster-subscriptions
   */
  getBroadcasterSubscriptions(
    params:
      | {
          /** The broadcaster's ID. This ID must match the user ID in the access token. */
          broadcaster_id: string;
          /** Filters the list to include only the specified subscribers (maximum 100). */
          user_id?: string | string[];
          /** The maximum number of items to return per page (1–100, default 20). */
          first?: number;
          /** The cursor used to get the next page of results; unavailable when `user_id` is specified. */
          after?: never;
          /** The cursor used to get the previous page of results; unavailable when `user_id` is specified. */
          before?: never;
        }
      | {
          /** The broadcaster's ID. This ID must match the user ID in the access token. */
          broadcaster_id: string;
          /** Filters the list to include only the specified subscribers; unavailable when paging by cursor. */
          user_id?: undefined;
          /** The maximum number of items to return per page (1–100, default 20). */
          first?: number;
          /** The cursor used to get the next page of results; unavailable on the first page. */
          after?: never;
          /** The cursor used to get the previous page of results; unavailable on the first page. */
          before?: never;
        }
      | {
          /** The broadcaster's ID. This ID must match the user ID in the access token. */
          broadcaster_id: string;
          /** Filters the list to include only the specified subscribers; unavailable when paging by cursor. */
          user_id?: undefined;
          /** The maximum number of items to return per page (1–100, default 20). */
          first?: number;
          /** The cursor used to get the next page of results. */
          after: string;
          /** The cursor used to get the previous page of results; unavailable with `after`. */
          before?: never;
        }
      | {
          /** The broadcaster's ID. This ID must match the user ID in the access token. */
          broadcaster_id: string;
          /** Filters the list to include only the specified subscribers; unavailable when paging by cursor. */
          user_id?: undefined;
          /** The maximum number of items to return per page (1–100, default 20). */
          first?: number;
          /** The cursor used to get the next page of results; unavailable with `before`. */
          after?: never;
          /** The cursor used to get the previous page of results. */
          before: string;
        },
  ): Promise<{
    /** The list of users that subscribe to the broadcaster. */
    data: {
      /** An ID that identifies the broadcaster. */
      broadcaster_id: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /**
       * The ID of the user that gifted the subscription to the user.
       * Is an empty string if `is_gift` is false. For an anonymous gift, the ID is 274598607,
       * which identifies the anonymousgifter account.
       */
      gifter_id: string;
      /** The gifter's login name. Is an empty string if `is_gift` is false. */
      gifter_login: string;
      /** The gifter's display name. Is an empty string if `is_gift` is false. */
      gifter_name: string;
      /** Whether the subscription is a gift subscription. Is true if the subscription was gifted. */
      is_gift: boolean;
      /** Whether the subscription is in a free trial. Is true while the subscription is in a free trial. */
      is_free_trial: boolean;
      /** The name of the subscription. */
      plan_name: string;
      /** The type of subscription: Tier 1, Tier 2, or Tier 3. */
      tier: "1000" | "2000" | "3000";
      /** An ID that identifies the subscribing user. */
      user_id: string;
      /** The user's display name. */
      user_name: string;
      /** The user's login name. */
      user_login: string;
    }[];
    /** Pagination information; omitted when the `user_id` query parameter is specified. */
    pagination?: {
      /** The cursor used to get the next or previous page of results. */
      cursor?: string;
    };
    /** The current number of subscriber points earned by the broadcaster; omitted when `user_id` is specified. */
    points?: number;
    /** The total number of users that subscribe to the broadcaster; omitted when `user_id` is specified. */
    total?: number;
  }> {
    return this.client.request("GET", buildUrl("/subscriptions", params));
  }

  /**
   * Checks whether the user subscribes to the broadcaster's channel.
   *
   * Authorization:
   * 🤖: `user:read:subscriptions` (the user must have authorized the application)
   * 👤: `user:read:subscriptions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/subscriptions/#check-user-subscription
   */
  checkUserSubscription(params: {
    /** The ID of a partner or affiliate broadcaster. */
    broadcaster_id: string;
    /** The ID of the user to check for a subscription to the broadcaster. */
    user_id: string;
  }): Promise<{
    /** A list that contains a single object with information about the user's subscription. */
    data: {
      /** An ID that identifies the broadcaster. */
      broadcaster_id: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** The ID of the user that gifted the subscription; included only if `is_gift` is true. */
      gifter_id?: string;
      /** The gifter's login name; included only if `is_gift` is true. */
      gifter_login?: string;
      /** The gifter's display name; included only if `is_gift` is true. */
      gifter_name?: string;
      /** Whether the subscription is a gift subscription. Is true if the subscription was gifted. */
      is_gift: boolean;
      /** Whether the subscription is in a free trial. Is true while the subscription is in a free trial. */
      is_free_trial: boolean;
      /** The type of subscription: Tier 1, Tier 2, or Tier 3. */
      tier: "1000" | "2000" | "3000";
    }[];
  }> {
    return this.client.request("GET", buildUrl("/subscriptions/user", params));
  }
}
