import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Conduits API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/conduits/
 */
export class Conduits extends Endpoint {
  /**
   * Gets the conduits for a client ID.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/conduits/#get-conduits
   */
  getConduits(): Promise<{
    /** A list containing information about the client's conduits. */
    data: {
      /** An ID that identifies the conduit. */
      id: string;
      /** The number of shards associated with the conduit. */
      shard_count: number;
    }[];
  }> {
    return this.client.request("GET", "/eventsub/conduits");
  }

  /**
   * Creates a new conduit.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/conduits/#create-conduits
   */
  createConduit(params: {
    /** The number of shards to create for the conduit (1–20,000). */
    shard_count: number;
  }): Promise<{
    /** A list containing the conduit that was created. */
    data: {
      /** An ID that identifies the conduit. */
      id: string;
      /** The number of shards created for the conduit. */
      shard_count: number;
    }[];
  }> {
    return this.client.request("POST", "/eventsub/conduits", params);
  }

  /**
   * Updates a conduit's shard count.
   * Lowering the count deletes shards above the new limit.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/conduits/#update-conduits
   */
  updateConduit(params: {
    /** An ID that identifies the conduit to update. */
    id: string;
    /** The new number of shards for the conduit (1–20,000). */
    shard_count: number;
  }): Promise<{
    /** A list containing the updated conduit. */
    data: {
      /** An ID that identifies the conduit. */
      id: string;
      /** The number of shards associated with the conduit after the update. */
      shard_count: number;
    }[];
  }> {
    return this.client.request("PATCH", "/eventsub/conduits", params);
  }

  /**
   * Deletes a specified conduit.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/conduits/#delete-conduit
   */
  deleteConduit(params: {
    /** An ID that identifies the conduit to delete. */
    id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/eventsub/conduits", params));
  }

  /**
   * Gets the shards for a conduit.
   * Only shards with an assigned transport are returned, so the list is empty for a new conduit.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/conduits/#get-conduit-shards
   */
  getConduitShards(params: {
    /** An ID that identifies the conduit whose shards to get. */
    conduit_id: string;
    /** The status of the shards to return. */
    status?:
      | "enabled"
      | "webhook_callback_verification_pending"
      | "webhook_callback_verification_failed"
      | "notification_failures_exceeded"
      | "websocket_disconnected"
      | "websocket_failed_ping_pong"
      | "websocket_received_inbound_traffic"
      | "websocket_connection_unused"
      | "websocket_internal_error"
      | "websocket_network_timeout"
      | "websocket_network_error"
      | "websocket_failed_to_reconnect";
    /** The cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** A list containing information about the conduit's shards. */
    data: {
      /** An ID that identifies the shard. */
      id: string;
      /** The shard's current status. */
      status:
        | "enabled"
        | "webhook_callback_verification_pending"
        | "webhook_callback_verification_failed"
        | "notification_failures_exceeded"
        | "websocket_disconnected"
        | "websocket_failed_ping_pong"
        | "websocket_received_inbound_traffic"
        | "websocket_connection_unused"
        | "websocket_internal_error"
        | "websocket_network_timeout"
        | "websocket_network_error"
        | "websocket_failed_to_reconnect";
      /** The transport details used to send notifications. */
      transport:
        | {
            /** The transport method. */
            method: "webhook";
            /** The URL where notifications are sent. */
            callback: string;
          }
        | {
            /** The transport method. */
            method: "websocket";
            /** An ID that identifies the WebSocket connection. */
            session_id: string;
            /** The UTC date and time when the WebSocket connection was established. */
            connected_at: string;
            /** The UTC date and time when the WebSocket connection was lost. */
            disconnected_at?: string;
          };
    }[];
    /** Information used to page through the list of results. */
    pagination: {
      /** The cursor used to get the next page of results, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/eventsub/conduits/shards", params));
  }

  /**
   * Updates the transports for one or more shards in a conduit.
   * A request can update up to 100 shards.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/conduits/#update-conduit-shards
   */
  updateConduitShards(params: {
    /** An ID that identifies the conduit whose shards to update. */
    conduit_id: string;
    /** The shards and their new transports. */
    shards: {
      /** An ID that identifies the shard to update. */
      id: string;
      /** The transport details that Twitch will use to send notifications. */
      transport:
        | {
            /** The transport method. */
            method: "webhook";
            /** The callback URL where notifications are sent. It must use HTTPS on port 443, and redirects aren't followed. */
            callback: string;
            /** The secret used to verify the signature. It must be an ASCII string of 10–100 characters. */
            secret?: string;
            /** A WebSocket session ID cannot be specified for a webhook transport. */
            session_id?: never;
          }
        | {
            /** The transport method. */
            method: "websocket";
            /** An ID that identifies the WebSocket connection. */
            session_id: string;
            /** A callback URL cannot be specified for a WebSocket transport. */
            callback?: never;
            /** A signing secret cannot be specified for a WebSocket transport. */
            secret?: never;
          };
    }[];
  }): Promise<{
    /** A list containing the shard updates that succeeded. */
    data: {
      /** An ID that identifies the successfully updated shard. */
      id: string;
      /** The shard's current status. */
      status:
        | "enabled"
        | "webhook_callback_verification_pending"
        | "webhook_callback_verification_failed"
        | "notification_failures_exceeded"
        | "websocket_disconnected"
        | "websocket_failed_ping_pong"
        | "websocket_received_inbound_traffic"
        | "websocket_connection_unused"
        | "websocket_internal_error"
        | "websocket_network_timeout"
        | "websocket_network_error"
        | "websocket_failed_to_reconnect";
      /** The transport details used to send notifications. */
      transport:
        | {
            /** The transport method. */
            method: "webhook";
            /** The URL where notifications are sent. */
            callback: string;
          }
        | {
            /** The transport method. */
            method: "websocket";
            /** An ID that identifies the WebSocket connection. */
            session_id: string;
            /** The UTC date and time when the WebSocket connection was established. */
            connected_at: string;
            /** The UTC date and time when the WebSocket connection was lost. */
            disconnected_at?: string;
          };
    }[];
    /** A list containing the shard updates that failed. */
    errors: {
      /** An ID that identifies the shard that failed to update. */
      id: string;
      /** The error that occurred while updating the shard. */
      message: string;
      /** The error code that identifies the failure. */
      code: "invalid_parameter" | "internal_error";
    }[];
  }> {
    return this.client.request("PATCH", "/eventsub/conduits/shards", params);
  }
}
