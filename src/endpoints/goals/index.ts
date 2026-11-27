import { Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Creator Goals API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/goals/
 */
export class Goals extends Endpoint {
  /**
   * Gets the broadcaster's list of active Creator Goals.
   *
   * Authorization:
   * 👤: `channel:read:goals`
   *
   * @see https://dev.twitch.tv/docs/api/reference/goals/#get-creator-goals
   * @param broadcaster_id The ID of the broadcaster that created the goals (must match token user).
   */
  getCreatorGoals(broadcaster_id: string): Promise<{
    data: {
      /** An ID that identifies this goal. */
      id: string;
      /** The ID of the broadcaster that created the goal. */
      broadcaster_id: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The type of goal. */
      type:
        | "follower"
        | "subscription"
        | "subscription_count"
        | "new_subscription"
        | "new_subscription_count"
        | "new_bit"
        | "new_cheerer";
      /** Goal description (empty string if not specified). */
      description: string;
      /** Current progress value of the goal. */
      current_amount: number;
      /** Target value of the goal. */
      target_amount: number;
      /** UTC date and time (RFC3339) when the goal was created. */
      created_at: string;
    }[];
  }> {
    return this.client.request("GET", "/goals?broadcaster_id=" + encodeURIComponent(broadcaster_id));
  }
}
