import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Polls API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/polls/
 */
export class Polls extends Endpoint {
  /**
   * Gets a list of polls created by the broadcaster.
   *
   * Authorization:
   * 👤: `channel:read:polls` or `channel:manage:polls`
   *
   * @see https://dev.twitch.tv/docs/api/reference/polls/#get-polls
   */
  getPolls(params: {
    /** Broadcaster ID (must match token user). */
    broadcaster_id: string;
    /** Poll ID or list of IDs to filter by (max 20). */
    id?: string | string[];
    /** Maximum number of polls per page (1–20, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** Poll ID. */
      id: string;
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Broadcaster display name. */
      broadcaster_name: string;
      /** Broadcaster login name. */
      broadcaster_login: string;
      /** Question viewers are voting on (max 60 characters). */
      title: string;
      /** Poll choices (2–5 items). */
      choices: {
        id: string;
        title: string;
        votes: number;
        channel_points_votes: number;
      }[];
      /** Whether viewers may cast additional votes with Channel Points. */
      channel_points_voting_enabled: boolean;
      /** Channel Points cost per additional vote. */
      channel_points_per_vote: number;
      /** Poll status. */
      status: "ACTIVE" | "COMPLETED" | "TERMINATED" | "ARCHIVED" | "MODERATED" | "INVALID";
      /** Poll duration in seconds. */
      duration: number;
      /** UTC date and time (RFC3339) when the poll started. */
      started_at: string;
      /** UTC date and time (RFC3339) when the poll ended (omitted while `ACTIVE`). */
      ended_at?: string;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/polls", params));
  }

  /**
   * Creates a poll for the broadcaster's channel.
   *
   * Authorization:
   * 👤: `channel:manage:polls`
   *
   * @see https://dev.twitch.tv/docs/api/reference/polls/#create-poll
   */
  createPoll(params: {
    /** Broadcaster ID (must match token user). */
    broadcaster_id: string;
    /** Poll question (max 60 characters). */
    title: string;
    /** Choices viewers can pick from (2–5 items, max 25 characters each). */
    choices: { title: string }[];
    /** Poll duration in seconds (15–1800). */
    duration: number;
    /** Whether viewers may cast extra votes with Channel Points (default `false`). */
    channel_points_voting_enabled?: boolean;
    /** Channel Points required per extra vote (1–1,000,000). */
    channel_points_per_vote?: number;
  }): Promise<{
    data: {
      id: string;
      broadcaster_id: string;
      broadcaster_name: string;
      broadcaster_login: string;
      title: string;
      choices: {
        id: string;
        title: string;
        votes: number;
        channel_points_votes: number;
      }[];
      channel_points_voting_enabled: boolean;
      channel_points_per_vote: number;
      status: "ACTIVE" | "COMPLETED" | "TERMINATED" | "ARCHIVED" | "MODERATED" | "INVALID";
      duration: number;
      started_at: string;
      ended_at?: string;
    }[];
  }> {
    return this.client.request("POST", "/polls", params);
  }

  /**
   * Ends an active poll and optionally archives it.
   *
   * Authorization:
   * 👤: `channel:manage:polls`
   *
   * @see https://dev.twitch.tv/docs/api/reference/polls/#end-poll
   */
  endPoll(params: {
    /** Broadcaster ID (must match token user). */
    broadcaster_id: string;
    /** ID of the poll to update. */
    id: string;
    /** Target status (`"TERMINATED"` or `"ARCHIVED"`). */
    status: "TERMINATED" | "ARCHIVED";
  }): Promise<{
    data: {
      id: string;
      broadcaster_id: string;
      broadcaster_name: string;
      broadcaster_login: string;
      title: string;
      choices: {
        id: string;
        title: string;
        votes: number;
        channel_points_votes: number;
      }[];
      channel_points_voting_enabled: boolean;
      channel_points_per_vote: number;
      status: "ACTIVE" | "COMPLETED" | "TERMINATED" | "ARCHIVED" | "MODERATED" | "INVALID";
      duration: number;
      started_at: string;
      ended_at?: string;
    }[];
  }> {
    return this.client.request("PATCH", "/polls", params);
  }
}
