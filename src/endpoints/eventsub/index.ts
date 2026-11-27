import { buildUrl, Endpoint } from "../../core/endpoint.ts";

const hasOwn = Object.prototype.hasOwnProperty;

type SubscriptionPayload<T extends string = string> = {
  type: T;
  version: string;
  condition: Record<string, unknown>;
  is_batching_enabled?: boolean;
  transport?: Record<string, string>;
};

type SubscriptionArgsMap = {
  "automod.message.hold": [broadcaster_user_id: string, moderator_user_id: string];
  "automod.message.update": [broadcaster_user_id: string, moderator_user_id: string];
  "automod.settings.update": [broadcaster_user_id: string, moderator_user_id: string];
  "automod.terms.update": [broadcaster_user_id: string, moderator_user_id: string];

  "channel.ad_break.begin": [broadcaster_user_id: string];
  "channel.bits.use": [broadcaster_user_id: string];
  "channel.cheer": [broadcaster_user_id: string];
  "channel.custom_power_up_redemption.add": [broadcaster_user_id: string, reward_id?: string];
  "channel.follow": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.raid": [
    condition:
      | { from_broadcaster_user_id: string; to_broadcaster_user_id?: never }
      | { to_broadcaster_user_id: string; from_broadcaster_user_id?: never },
  ];
  "channel.shoutout.create": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.shoutout.receive": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.subscribe": [broadcaster_user_id: string];
  "channel.subscription.end": [broadcaster_user_id: string];
  "channel.subscription.gift": [broadcaster_user_id: string];
  "channel.subscription.message": [broadcaster_user_id: string];
  "channel.update": [broadcaster_user_id: string];
  "channel.vip.add": [broadcaster_user_id: string];
  "channel.vip.remove": [broadcaster_user_id: string];

  "channel.ban": [broadcaster_user_id: string];
  "channel.moderate": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.moderator.add": [broadcaster_user_id: string];
  "channel.moderator.remove": [broadcaster_user_id: string];
  "channel.shield_mode.begin": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.shield_mode.end": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.suspicious_user.message": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.suspicious_user.update": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.unban": [broadcaster_user_id: string];
  "channel.unban_request.create": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.unban_request.resolve": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.warning.acknowledge": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.warning.send": [broadcaster_user_id: string, moderator_user_id: string];

  "channel.channel_points_automatic_reward_redemption.add": [broadcaster_user_id: string];
  "channel.channel_points_custom_reward_redemption.add": [broadcaster_user_id: string, reward_id?: string];
  "channel.channel_points_custom_reward_redemption.update": [broadcaster_user_id: string, reward_id?: string];
  "channel.channel_points_custom_reward.add": [broadcaster_user_id: string];
  "channel.channel_points_custom_reward.remove": [broadcaster_user_id: string, reward_id?: string];
  "channel.channel_points_custom_reward.update": [broadcaster_user_id: string, reward_id?: string];

  "channel.charity_campaign.donate": [broadcaster_user_id: string];
  "channel.charity_campaign.progress": [broadcaster_user_id: string];
  "channel.charity_campaign.start": [broadcaster_user_id: string];
  "channel.charity_campaign.stop": [broadcaster_user_id: string];

  "channel.chat_settings.update": [broadcaster_user_id: string, user_id: string];
  "channel.chat.clear": [broadcaster_user_id: string, user_id: string];
  "channel.chat.clear_user_messages": [broadcaster_user_id: string, user_id: string];
  "channel.chat.message": [broadcaster_user_id: string, user_id: string];
  "channel.chat.message_delete": [broadcaster_user_id: string, user_id: string];
  "channel.chat.notification": [broadcaster_user_id: string, user_id: string];
  "channel.chat.user_message_hold": [broadcaster_user_id: string, user_id: string];
  "channel.chat.user_message_update": [broadcaster_user_id: string, user_id: string];
  "channel.shared_chat.begin": [broadcaster_user_id: string];
  "channel.shared_chat.end": [broadcaster_user_id: string];
  "channel.shared_chat.update": [broadcaster_user_id: string];

  "conduit.shard.disabled": [client_id: string, conduit_id?: string];
  "drop.entitlement.grant": [organization_id: string, category_id?: string, campaign_id?: string];
  "extension.bits_transaction.create": [extension_client_id: string];

  "channel.goal.begin": [broadcaster_user_id: string];
  "channel.goal.end": [broadcaster_user_id: string];
  "channel.goal.progress": [broadcaster_user_id: string];

  "channel.guest_star_guest.update": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.guest_star_session.begin": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.guest_star_session.end": [broadcaster_user_id: string, moderator_user_id: string];
  "channel.guest_star_settings.update": [broadcaster_user_id: string, moderator_user_id: string];

  "channel.hype_train.begin": [broadcaster_user_id: string];
  "channel.hype_train.end": [broadcaster_user_id: string];
  "channel.hype_train.progress": [broadcaster_user_id: string];

  "channel.poll.begin": [broadcaster_user_id: string];
  "channel.poll.end": [broadcaster_user_id: string];
  "channel.poll.progress": [broadcaster_user_id: string];

  "channel.prediction.begin": [broadcaster_user_id: string];
  "channel.prediction.end": [broadcaster_user_id: string];
  "channel.prediction.lock": [broadcaster_user_id: string];
  "channel.prediction.progress": [broadcaster_user_id: string];

  "stream.offline": [broadcaster_user_id: string];
  "stream.online": [broadcaster_user_id: string];

  "user.authorization.grant": [client_id: string];
  "user.authorization.revoke": [client_id: string];
  "user.update": [user_id: string];
  "user.whisper.message": [user_id: string];
};

/** Supported Twitch EventSub subscription type names. */
export type SubscriptionType = keyof SubscriptionArgsMap;

/** Tuple of condition arguments required for the given EventSub {@link SubscriptionType}. */
export type SubscriptionArgs<T> = T extends SubscriptionType ? SubscriptionArgsMap[T] : never;

function broadcaster<T extends string>(
  type: T,
  version: string,
): (broadcaster_user_id: string) => SubscriptionPayload<T> {
  return (broadcaster_user_id: string) => ({
    type,
    version,
    condition: { broadcaster_user_id },
  });
}

function broadcasterMod<T extends string>(
  type: T,
  version: string,
): (broadcaster_user_id: string, moderator_user_id: string) => SubscriptionPayload<T> {
  return (broadcaster_user_id: string, moderator_user_id: string) => ({
    type,
    version,
    condition: { broadcaster_user_id, moderator_user_id },
  });
}

function chatSub<T extends string>(
  type: T,
  version: string,
): (broadcaster_user_id: string, user_id: string) => SubscriptionPayload<T> {
  return (broadcaster_user_id: string, user_id: string) => ({
    type,
    version,
    condition: { broadcaster_user_id, user_id },
  });
}

function rewardSub<T extends string>(
  type: T,
  version: string,
): (broadcaster_user_id: string, reward_id?: string) => SubscriptionPayload<T> {
  return (broadcaster_user_id: string, reward_id?: string) => ({
    type,
    version,
    condition: reward_id !== undefined ? { broadcaster_user_id, reward_id } : { broadcaster_user_id },
  });
}

function clientSub<T extends string>(type: T, version: string): (client_id: string) => SubscriptionPayload<T> {
  return (client_id: string) => ({
    type,
    version,
    condition: { client_id },
  });
}

function userSub<T extends string>(type: T, version: string): (user_id: string) => SubscriptionPayload<T> {
  return (user_id: string) => ({
    type,
    version,
    condition: { user_id },
  });
}

const subscriptions: {
  [K in SubscriptionType]: (...args: SubscriptionArgsMap[K]) => SubscriptionPayload<K>;
} = {
  "automod.message.hold": broadcasterMod("automod.message.hold", "2"),
  "automod.message.update": broadcasterMod("automod.message.update", "2"),
  "automod.settings.update": broadcasterMod("automod.settings.update", "1"),
  "automod.terms.update": broadcasterMod("automod.terms.update", "1"),

  "channel.ad_break.begin": broadcaster("channel.ad_break.begin", "1"),
  "channel.bits.use": broadcaster("channel.bits.use", "1"),
  "channel.cheer": broadcaster("channel.cheer", "1"),
  "channel.custom_power_up_redemption.add": rewardSub("channel.custom_power_up_redemption.add", "1"),
  "channel.follow": broadcasterMod("channel.follow", "2"),
  "channel.raid": (
    condition:
      | { from_broadcaster_user_id: string; to_broadcaster_user_id?: never }
      | { to_broadcaster_user_id: string; from_broadcaster_user_id?: never },
  ) => ({
    type: "channel.raid" as const,
    version: "1",
    condition,
  }),
  "channel.shoutout.create": broadcasterMod("channel.shoutout.create", "1"),
  "channel.shoutout.receive": broadcasterMod("channel.shoutout.receive", "1"),
  "channel.subscribe": broadcaster("channel.subscribe", "1"),
  "channel.subscription.end": broadcaster("channel.subscription.end", "1"),
  "channel.subscription.gift": broadcaster("channel.subscription.gift", "1"),
  "channel.subscription.message": broadcaster("channel.subscription.message", "1"),
  "channel.update": broadcaster("channel.update", "2"),
  "channel.vip.add": broadcaster("channel.vip.add", "1"),
  "channel.vip.remove": broadcaster("channel.vip.remove", "1"),

  "channel.ban": broadcaster("channel.ban", "1"),
  "channel.moderate": broadcasterMod("channel.moderate", "2"),
  "channel.moderator.add": broadcaster("channel.moderator.add", "1"),
  "channel.moderator.remove": broadcaster("channel.moderator.remove", "1"),
  "channel.shield_mode.begin": broadcasterMod("channel.shield_mode.begin", "1"),
  "channel.shield_mode.end": broadcasterMod("channel.shield_mode.end", "1"),
  "channel.suspicious_user.message": broadcasterMod("channel.suspicious_user.message", "1"),
  "channel.suspicious_user.update": broadcasterMod("channel.suspicious_user.update", "1"),
  "channel.unban": broadcaster("channel.unban", "1"),
  "channel.unban_request.create": broadcasterMod("channel.unban_request.create", "1"),
  "channel.unban_request.resolve": broadcasterMod("channel.unban_request.resolve", "1"),
  "channel.warning.acknowledge": broadcasterMod("channel.warning.acknowledge", "1"),
  "channel.warning.send": broadcasterMod("channel.warning.send", "1"),

  "channel.channel_points_automatic_reward_redemption.add": broadcaster(
    "channel.channel_points_automatic_reward_redemption.add",
    "2",
  ),
  "channel.channel_points_custom_reward_redemption.add": rewardSub(
    "channel.channel_points_custom_reward_redemption.add",
    "1",
  ),
  "channel.channel_points_custom_reward_redemption.update": rewardSub(
    "channel.channel_points_custom_reward_redemption.update",
    "1",
  ),
  "channel.channel_points_custom_reward.add": broadcaster("channel.channel_points_custom_reward.add", "1"),
  "channel.channel_points_custom_reward.remove": rewardSub("channel.channel_points_custom_reward.remove", "1"),
  "channel.channel_points_custom_reward.update": rewardSub("channel.channel_points_custom_reward.update", "1"),

  "channel.charity_campaign.donate": broadcaster("channel.charity_campaign.donate", "1"),
  "channel.charity_campaign.progress": broadcaster("channel.charity_campaign.progress", "1"),
  "channel.charity_campaign.start": broadcaster("channel.charity_campaign.start", "1"),
  "channel.charity_campaign.stop": broadcaster("channel.charity_campaign.stop", "1"),

  "channel.chat_settings.update": chatSub("channel.chat_settings.update", "1"),
  "channel.chat.clear": chatSub("channel.chat.clear", "1"),
  "channel.chat.clear_user_messages": chatSub("channel.chat.clear_user_messages", "1"),
  "channel.chat.message": chatSub("channel.chat.message", "1"),
  "channel.chat.message_delete": chatSub("channel.chat.message_delete", "1"),
  "channel.chat.notification": chatSub("channel.chat.notification", "1"),
  "channel.chat.user_message_hold": chatSub("channel.chat.user_message_hold", "1"),
  "channel.chat.user_message_update": chatSub("channel.chat.user_message_update", "1"),
  "channel.shared_chat.begin": broadcaster("channel.shared_chat.begin", "1"),
  "channel.shared_chat.end": broadcaster("channel.shared_chat.end", "1"),
  "channel.shared_chat.update": broadcaster("channel.shared_chat.update", "1"),

  "conduit.shard.disabled": (client_id: string, conduit_id?: string) => ({
    type: "conduit.shard.disabled" as const,
    version: "1",
    condition: conduit_id !== undefined ? { client_id, conduit_id } : { client_id },
  }),

  "drop.entitlement.grant": (organization_id: string, category_id?: string, campaign_id?: string) => {
    const condition: { organization_id: string; category_id?: string; campaign_id?: string } = { organization_id };
    if (category_id !== undefined) condition.category_id = category_id;
    if (campaign_id !== undefined) condition.campaign_id = campaign_id;
    return {
      type: "drop.entitlement.grant" as const,
      version: "1",
      condition,
      is_batching_enabled: true,
    };
  },

  "extension.bits_transaction.create": (extension_client_id: string) => ({
    type: "extension.bits_transaction.create" as const,
    version: "1",
    condition: { extension_client_id },
  }),

  "channel.goal.begin": broadcaster("channel.goal.begin", "1"),
  "channel.goal.end": broadcaster("channel.goal.end", "1"),
  "channel.goal.progress": broadcaster("channel.goal.progress", "1"),

  "channel.guest_star_guest.update": broadcasterMod("channel.guest_star_guest.update", "beta"),
  "channel.guest_star_session.begin": broadcasterMod("channel.guest_star_session.begin", "beta"),
  "channel.guest_star_session.end": broadcasterMod("channel.guest_star_session.end", "beta"),
  "channel.guest_star_settings.update": broadcasterMod("channel.guest_star_settings.update", "beta"),

  "channel.hype_train.begin": broadcaster("channel.hype_train.begin", "2"),
  "channel.hype_train.end": broadcaster("channel.hype_train.end", "2"),
  "channel.hype_train.progress": broadcaster("channel.hype_train.progress", "2"),

  "channel.poll.begin": broadcaster("channel.poll.begin", "1"),
  "channel.poll.end": broadcaster("channel.poll.end", "1"),
  "channel.poll.progress": broadcaster("channel.poll.progress", "1"),

  "channel.prediction.begin": broadcaster("channel.prediction.begin", "1"),
  "channel.prediction.end": broadcaster("channel.prediction.end", "1"),
  "channel.prediction.lock": broadcaster("channel.prediction.lock", "1"),
  "channel.prediction.progress": broadcaster("channel.prediction.progress", "1"),

  "stream.offline": broadcaster("stream.offline", "1"),
  "stream.online": broadcaster("stream.online", "1"),

  "user.authorization.grant": clientSub("user.authorization.grant", "1"),
  "user.authorization.revoke": clientSub("user.authorization.revoke", "1"),
  "user.update": userSub("user.update", "1"),
  "user.whisper.message": userSub("user.whisper.message", "1"),
};

/**
 * Twitch Helix EventSub API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/eventsub/
 */
export class Eventsub extends Endpoint {
  /**
   * Gets a list of EventSub subscriptions created by the client in the access token.
   * Only one filter parameter (`status`, `type`, `user_id`, `subscription_id`, or `conduit_id`) may be used at a time.
   *
   * Authorization:
   * 🤖: no scopes (returns `webhook` and `conduit` subscriptions)
   * 👤: any scopes (returns `websocket` subscriptions created by the user)
   *
   * @see https://dev.twitch.tv/docs/api/reference/eventsub/#get-eventsub-subscriptions
   */
  getSubscriptions(params?: {
    /** Filter subscriptions by status. */
    status?:
      | "enabled"
      | "webhook_callback_verification_pending"
      | "webhook_callback_verification_failed"
      | "notification_failures_exceeded"
      | "authorization_revoked"
      | "moderator_removed"
      | "guest_star_moderator_removed"
      | "user_removed"
      | "chat_user_banned"
      | "version_removed"
      | "beta_maintenance"
      | "websocket_disconnected"
      | "websocket_failed_ping_pong"
      | "websocket_received_inbound_traffic"
      | "websocket_connection_unused"
      | "websocket_internal_error"
      | "websocket_network_timeout"
      | "websocket_network_error"
      | "websocket_failed_to_reconnect"
      | "conduit_deleted";
    /** Filter subscriptions by subscription type. */
    type?: SubscriptionType | (string & {});
    /** Filter subscriptions containing this user ID in their condition. */
    user_id?: string;
    /** Filter by a specific subscription ID. */
    subscription_id?: string;
    /** Filter subscriptions by conduit ID. */
    conduit_id?: string;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** Subscription ID. */
      id: string;
      /** Current subscription status. */
      status:
        | "enabled"
        | "webhook_callback_verification_pending"
        | "webhook_callback_verification_failed"
        | "notification_failures_exceeded"
        | "authorization_revoked"
        | "moderator_removed"
        | "guest_star_moderator_removed"
        | "user_removed"
        | "chat_user_banned"
        | "version_removed"
        | "beta_maintenance"
        | "websocket_disconnected"
        | "websocket_failed_ping_pong"
        | "websocket_received_inbound_traffic"
        | "websocket_connection_unused"
        | "websocket_internal_error"
        | "websocket_network_timeout"
        | "websocket_network_error"
        | "websocket_failed_to_reconnect"
        | "conduit_deleted";
      /** Subscription type name. */
      type: string;
      /** Subscription type version. */
      version: string;
      /** Cost applied toward subscription limits. */
      cost: number;
      /** Condition parameters for the subscription. */
      condition: Record<string, string>;
      /** UTC date and time (RFC3339) when the subscription was created. */
      created_at: string;
      /** Transport details used to deliver notifications. */
      transport:
        | {
            method: "webhook";
            callback: string;
          }
        | {
            method: "websocket";
            session_id: string;
            connected_at: string;
            disconnected_at?: string;
          }
        | {
            method: "conduit";
            conduit_id: string;
          };
      /** Present and `true` when notifications are batched (e.g., `drop.entitlement.grant`). */
      is_batching_enabled?: boolean;
    }[];
    /** Total number of subscriptions matching the token type. */
    total: number;
    /** Sum of all subscription costs. */
    total_cost: number;
    /** Maximum total cost allowed. */
    max_total_cost: number;
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/eventsub/subscriptions", params));
  }

  /**
   * Deletes an EventSub subscription.
   *
   * Authorization:
   * 🤖: required for `webhook` or `conduit` subscriptions
   * 👤: required for `websocket` subscriptions
   *
   * @see https://dev.twitch.tv/docs/api/reference/eventsub/#delete-eventsub-subscription
   * @param id The ID of the subscription to delete.
   */
  deleteSubscription(id: string): Promise<void> {
    return this.client.request("DELETE", "/eventsub/subscriptions?id=" + encodeURIComponent(id));
  }

  /**
   * Deletes multiple EventSub subscriptions concurrently.
   *
   * @see https://dev.twitch.tv/docs/api/reference/eventsub/#delete-eventsub-subscription
   * @param ids List of subscription IDs to delete.
   */
  deleteSubscriptions(ids: string[]): Promise<void> {
    if (ids.length === 0) return Promise.resolve();
    if (ids.length === 1) return this.deleteSubscription(ids[0]!);
    return Promise.all(ids.map((id) => this.deleteSubscription(id))).then(() => undefined);
  }

  /**
   * Typed builders for creating EventSub subscriptions across WebSocket, Webhook, Conduit, or custom payloads.
   *
   * @see https://dev.twitch.tv/docs/api/reference/eventsub/#create-eventsub-subscription
   */
  readonly createSubscription = {
    /**
     * Creates an EventSub subscription delivered over a WebSocket session.
     *
     * Authorization:
     * 👤: requires the scope required by `type`
     */
    websocket: <T extends SubscriptionType>(
      session_id: string,
      type: T,
      ...args: SubscriptionArgs<T>
    ): Promise<{
      data: {
        /** Subscription ID. */
        id: string;
        /** Subscription status (`"enabled"` or `"webhook_callback_verification_pending"`). */
        status: "enabled" | "webhook_callback_verification_pending";
        /** Subscription type name. */
        type: string;
        /** Subscription type version. */
        version: string;
        /** Cost applied toward subscription limits. */
        cost: number;
        /** Condition parameters for the subscription. */
        condition: Record<string, string>;
        /** UTC date and time (RFC3339) when the subscription was created. */
        created_at: string;
        /** Transport details used to deliver notifications. */
        transport:
          | {
              method: "webhook";
              callback: string;
            }
          | {
              method: "websocket";
              session_id: string;
              connected_at: string;
            }
          | {
              method: "conduit";
              conduit_id: string;
            };
        /** Present and `true` when notifications are batched. */
        is_batching_enabled?: boolean;
      }[];
      /** Total number of subscriptions created. */
      total: number;
      /** Sum of all subscription costs. */
      total_cost: number;
      /** Maximum total cost allowed. */
      max_total_cost: number;
    }> => this.sendCreate(type, args, { method: "websocket", session_id }),

    /**
     * Creates an EventSub subscription delivered via HTTPS Webhook.
     *
     * Authorization:
     * 🤖: user must have previously authorized the app with the scope required by `type`
     */
    webhook: <T extends SubscriptionType>(
      callback: string,
      secret: string,
      type: T,
      ...args: SubscriptionArgs<T>
    ): Promise<{
      data: {
        /** Subscription ID. */
        id: string;
        /** Subscription status (`"enabled"` or `"webhook_callback_verification_pending"`). */
        status: "enabled" | "webhook_callback_verification_pending";
        /** Subscription type name. */
        type: string;
        /** Subscription type version. */
        version: string;
        /** Cost applied toward subscription limits. */
        cost: number;
        /** Condition parameters for the subscription. */
        condition: Record<string, string>;
        /** UTC date and time (RFC3339) when the subscription was created. */
        created_at: string;
        /** Transport details used to deliver notifications. */
        transport:
          | {
              method: "webhook";
              callback: string;
            }
          | {
              method: "websocket";
              session_id: string;
              connected_at: string;
            }
          | {
              method: "conduit";
              conduit_id: string;
            };
        /** Present and `true` when notifications are batched. */
        is_batching_enabled?: boolean;
      }[];
      /** Total number of subscriptions created. */
      total: number;
      /** Sum of all subscription costs. */
      total_cost: number;
      /** Maximum total cost allowed. */
      max_total_cost: number;
    }> => this.sendCreate(type, args, { method: "webhook", callback, secret }),

    /**
     * Creates an EventSub subscription delivered to a Conduit.
     *
     * Authorization:
     * 🤖: user must have previously authorized the app with the scope required by `type`
     */
    conduit: <T extends SubscriptionType>(
      conduit_id: string,
      type: T,
      ...args: SubscriptionArgs<T>
    ): Promise<{
      data: {
        /** Subscription ID. */
        id: string;
        /** Subscription status (`"enabled"` or `"webhook_callback_verification_pending"`). */
        status: "enabled" | "webhook_callback_verification_pending";
        /** Subscription type name. */
        type: string;
        /** Subscription type version. */
        version: string;
        /** Cost applied toward subscription limits. */
        cost: number;
        /** Condition parameters for the subscription. */
        condition: Record<string, string>;
        /** UTC date and time (RFC3339) when the subscription was created. */
        created_at: string;
        /** Transport details used to deliver notifications. */
        transport:
          | {
              method: "webhook";
              callback: string;
            }
          | {
              method: "websocket";
              session_id: string;
              connected_at: string;
            }
          | {
              method: "conduit";
              conduit_id: string;
            };
        /** Present and `true` when notifications are batched. */
        is_batching_enabled?: boolean;
      }[];
      /** Total number of subscriptions created. */
      total: number;
      /** Sum of all subscription costs. */
      total_cost: number;
      /** Maximum total cost allowed. */
      max_total_cost: number;
    }> => this.sendCreate(type, args, { method: "conduit", conduit_id }),

    /**
     * Creates an EventSub subscription using a raw request payload (useful for custom versions or new subscription types).
     */
    custom: (params: {
      type: string;
      version: string;
      condition: Record<string, string>;
      transport:
        | { method: "webhook"; callback: string; secret: string }
        | { method: "websocket"; session_id: string }
        | { method: "conduit"; conduit_id: string };
      is_batching_enabled?: boolean;
    }): Promise<{
      data: {
        /** Subscription ID. */
        id: string;
        /** Subscription status (`"enabled"` or `"webhook_callback_verification_pending"`). */
        status: "enabled" | "webhook_callback_verification_pending";
        /** Subscription type name. */
        type: string;
        /** Subscription type version. */
        version: string;
        /** Cost applied toward subscription limits. */
        cost: number;
        /** Condition parameters for the subscription. */
        condition: Record<string, string>;
        /** UTC date and time (RFC3339) when the subscription was created. */
        created_at: string;
        /** Transport details used to deliver notifications. */
        transport:
          | {
              method: "webhook";
              callback: string;
            }
          | {
              method: "websocket";
              session_id: string;
              connected_at: string;
            }
          | {
              method: "conduit";
              conduit_id: string;
            };
        /** Present and `true` when notifications are batched. */
        is_batching_enabled?: boolean;
      }[];
      /** Total number of subscriptions created. */
      total: number;
      /** Sum of all subscription costs. */
      total_cost: number;
      /** Maximum total cost allowed. */
      max_total_cost: number;
    }> => this.postSubscription(params),
  };

  private sendCreate(type: SubscriptionType, args: unknown[], transport: Record<string, string>) {
    if (!hasOwn.call(subscriptions, type)) {
      throw new TypeError(`Unknown EventSub subscription type: ${String(type)}`);
    }
    const payload = (subscriptions[type] as (...a: unknown[]) => SubscriptionPayload)(...args);
    payload.transport = transport;
    return this.postSubscription(payload);
  }

  private postSubscription(body: unknown): Promise<{
    data: {
      /** Subscription ID. */
      id: string;
      /** Subscription status (`"enabled"` or `"webhook_callback_verification_pending"`). */
      status: "enabled" | "webhook_callback_verification_pending";
      /** Subscription type name. */
      type: string;
      /** Subscription type version. */
      version: string;
      /** Cost applied toward subscription limits. */
      cost: number;
      /** Condition parameters for the subscription. */
      condition: Record<string, string>;
      /** UTC date and time (RFC3339) when the subscription was created. */
      created_at: string;
      /** Transport details used to deliver notifications. */
      transport:
        | {
            method: "webhook";
            callback: string;
          }
        | {
            method: "websocket";
            session_id: string;
            connected_at: string;
          }
        | {
            method: "conduit";
            conduit_id: string;
          };
      /** Present and `true` when notifications are batched. */
      is_batching_enabled?: boolean;
    }[];
    /** Total number of subscriptions created. */
    total: number;
    /** Sum of all subscription costs. */
    total_cost: number;
    /** Maximum total cost allowed. */
    max_total_cost: number;
  }> {
    return this.client.request("POST", "/eventsub/subscriptions", body);
  }
}
