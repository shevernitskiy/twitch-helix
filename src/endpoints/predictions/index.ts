import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Channel Points Predictions API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/predictions/
 */
export class Predictions extends Endpoint {
  /**
   * Gets a list of Channel Points Predictions created by the broadcaster.
   *
   * Authorization:
   * 👤: `channel:read:predictions` or `channel:manage:predictions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/predictions/#get-predictions
   */
  getPredictions(params: {
    /** Broadcaster ID (must match token user). */
    broadcaster_id: string;
    /** Prediction ID or list of IDs to filter by (max 25). */
    id?: string | string[];
    /** Maximum number of predictions per page (1–25, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** Prediction ID. */
      id: string;
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Broadcaster display name. */
      broadcaster_name: string;
      /** Broadcaster login name. */
      broadcaster_login: string;
      /** Question the prediction asks (max 45 characters). */
      title: string;
      /** Winning outcome ID (`null` unless `status` is `"RESOLVED"`). */
      winning_outcome_id: string | null;
      /** Possible outcomes for the prediction. */
      outcomes: {
        id: string;
        title: string;
        users: number;
        channel_points: number;
        top_predictors:
          | {
              user_id: string;
              user_name: string;
              user_login: string;
              channel_points_used: number;
              channel_points_won: number | null;
            }[]
          | null;
        color: "BLUE" | "PINK";
      }[];
      /** Prediction window length in seconds. */
      prediction_window: number;
      /** Prediction status. */
      status: "ACTIVE" | "CANCELED" | "LOCKED" | "RESOLVED";
      /** UTC date and time (RFC3339) when the prediction began. */
      created_at: string;
      /** UTC date and time (RFC3339) when the prediction ended, or `null` if active. */
      ended_at: string | null;
      /** UTC date and time (RFC3339) when the prediction was locked, or `null`. */
      locked_at: string | null;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/predictions", params));
  }

  /**
   * Creates a Channel Points Prediction.
   *
   * Authorization:
   * 👤: `channel:manage:predictions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/predictions/#create-prediction
   */
  createPrediction(params: {
    /** Broadcaster ID (must match token user). */
    broadcaster_id: string;
    /** Prediction question (max 45 characters). */
    title: string;
    /** Possible outcomes (2–10 items, max 25 characters each). */
    outcomes: { title: string }[];
    /** Prediction window length in seconds (1–1800). */
    prediction_window: number;
  }): Promise<{
    data: {
      id: string;
      broadcaster_id: string;
      broadcaster_name: string;
      broadcaster_login: string;
      title: string;
      winning_outcome_id: string | null;
      outcomes: {
        id: string;
        title: string;
        users: number;
        channel_points: number;
        top_predictors:
          | {
              user_id: string;
              user_name: string;
              user_login: string;
              channel_points_used: number;
              channel_points_won: number | null;
            }[]
          | null;
        color: "BLUE" | "PINK";
      }[];
      prediction_window: number;
      status: "ACTIVE" | "CANCELED" | "LOCKED" | "RESOLVED";
      created_at: string;
      ended_at: string | null;
      locked_at: string | null;
    }[];
  }> {
    return this.client.request("POST", "/predictions", params);
  }

  /**
   * Locks, resolves, or cancels an active Channel Points Prediction.
   *
   * Authorization:
   * 👤: `channel:manage:predictions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/predictions/#end-prediction
   */
  endPrediction(params: {
    /** Broadcaster ID (must match token user). */
    broadcaster_id: string;
    /** ID of the prediction to update. */
    id: string;
    /** New prediction status (`"RESOLVED"`, `"CANCELED"`, or `"LOCKED"`). */
    status: "RESOLVED" | "CANCELED" | "LOCKED";
    /** Winning outcome ID (required when `status` is `"RESOLVED"`). */
    winning_outcome_id?: string;
  }): Promise<{
    data: {
      id: string;
      broadcaster_id: string;
      broadcaster_name: string;
      broadcaster_login: string;
      title: string;
      winning_outcome_id: string | null;
      outcomes: {
        id: string;
        title: string;
        users: number;
        channel_points: number;
        top_predictors:
          | {
              user_id: string;
              user_name: string;
              user_login: string;
              channel_points_used: number;
              channel_points_won: number | null;
            }[]
          | null;
        color: "BLUE" | "PINK";
      }[];
      prediction_window: number;
      status: "ACTIVE" | "CANCELED" | "LOCKED" | "RESOLVED";
      created_at: string;
      ended_at: string | null;
      locked_at: string | null;
    }[];
  }> {
    return this.client.request("PATCH", "/predictions", params);
  }
}
