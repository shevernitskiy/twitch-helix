import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Raids API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/raids/
 */
export class Raids extends Endpoint {
  /**
   * Raids another broadcaster's channel.
   *
   * Authorization:
   * 👤: `channel:manage:raids`
   *
   * @see https://dev.twitch.tv/docs/api/reference/raids/#start-a-raid
   */
  startRaid(params: {
    /** ID of the broadcaster sending the raid (must match token user). */
    from_broadcaster_id: string;
    /** ID of the target broadcaster to raid. */
    to_broadcaster_id: string;
  }): Promise<{
    data: {
      /** UTC date and time (RFC3339) when the raid was requested. */
      created_at: string;
      /**
       * Whether the raided channel contains mature content.
       * @deprecated Deprecated by Twitch; always returns `false`.
       */
      is_mature: boolean;
    }[];
  }> {
    return this.client.request("POST", buildUrl("/raids", params));
  }

  /**
   * Cancels a pending raid.
   *
   * Authorization:
   * 👤: `channel:manage:raids`
   *
   * @see https://dev.twitch.tv/docs/api/reference/raids/#cancel-a-raid
   * @param broadcaster_id ID of the broadcaster that initiated the raid (must match token user).
   */
  cancelRaid(broadcaster_id: string): Promise<void> {
    return this.client.request("DELETE", "/raids?broadcaster_id=" + encodeURIComponent(broadcaster_id));
  }
}
