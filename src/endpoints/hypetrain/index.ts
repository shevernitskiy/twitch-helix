import { Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Hype Train API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/hype-train/
 */
export class HypeTrain extends Endpoint {
  /**
   * Gets information about the channel's current Hype Train and all-time records.
   *
   * Authorization:
   * 👤: `channel:read:hype_train`
   *
   * @see https://dev.twitch.tv/docs/api/reference/hype-train/#get-hype-train-status
   * @param broadcaster_id The User ID of the channel broadcaster (must match token user).
   */
  getHypeTrainStatus(broadcaster_id: string): Promise<{
    data: {
      /** Current active Hype Train, or `null` if inactive. */
      current: {
        /** Hype Train ID. */
        id: string;
        /** Broadcaster user ID. */
        broadcaster_user_id: string;
        /** Broadcaster login name. */
        broadcaster_user_login: string;
        /** Broadcaster display name. */
        broadcaster_user_name: string;
        /** Current Hype Train level. */
        level: number;
        /** Total points contributed to the Hype Train. */
        total: number;
        /** Points contributed toward the current level. */
        progress: number;
        /** Points required to reach the next level. */
        goal: number;
        /** Top contributors by contribution type. */
        top_contributions: {
          user_id: string;
          user_login: string;
          user_name: string;
          type: "bits" | "subscription" | "other";
          total: number;
        }[];
        /** Broadcasters participating in a shared Hype Train, or `null` if not shared. */
        shared_train_participants:
          | {
              broadcaster_user_id: string;
              broadcaster_user_login: string;
              broadcaster_user_name: string;
            }[]
          | null;
        /** Timestamp when the Hype Train started. */
        started_at: string;
        /** Timestamp when the Hype Train expires. */
        expires_at: string;
        /** Hype Train type. */
        type: "treasure" | "golden_kappa" | "regular";
        /** Whether the Hype Train is shared across channels. */
        is_shared_train: boolean;
      } | null;
      /** Channel's all-time Hype Train record, or `null` if none occurred. */
      all_time_high: {
        level: number;
        total: number;
        achieved_at: string;
      } | null;
      /** Channel's all-time shared Hype Train record, or `null` if none occurred. */
      shared_all_time_high: {
        level: number;
        total: number;
        achieved_at: string;
      } | null;
    }[];
  }> {
    return this.client.request("GET", "/hypetrain/status?broadcaster_id=" + encodeURIComponent(broadcaster_id));
  }
}
