import { Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Ads API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ads/
 */
export class Ads extends Endpoint {
  /**
   * Starts a commercial on the specified channel.
   *
   * Authorization:
   * 🤖: `channel:edit:commercial`
   * 👤: `channel:edit:commercial`
   *
   * @see https://dev.twitch.tv/docs/api/reference/ads/#start-commercial
   */
  startCommercial(params: {
    /** The ID of the partner or affiliate broadcaster that wants to run the commercial (must match token user). */
    broadcaster_id: string;
    /** Desired length of the commercial in seconds (capped at channel maximum, typically 180). */
    length: number;
  }): Promise<{
    data: {
      /** The length of the commercial, in seconds. */
      length: number;
      /** Message indicating whether Twitch was able to serve an ad. */
      message: string;
      /** Number of seconds to wait before running another commercial. */
      retry_after: number;
    }[];
  }> {
    return this.client.request("POST", "/channels/commercial", params);
  }

  /**
   * Gets ad schedule related information for the specified channel.
   *
   * Authorization:
   * 🤖: `channel:read:ads`
   * 👤: `channel:read:ads`
   *
   * @see https://dev.twitch.tv/docs/api/reference/ads/#get-ad-schedule
   * @param broadcaster_id The ID of the broadcaster (must match the `user_id` in the token).
   */
  getAdSchedule(broadcaster_id: string): Promise<{
    data: {
      /** Number of snoozes available for the broadcaster. */
      snooze_count: number;
      /** Unix timestamp (seconds) when the broadcaster gains an additional snooze, or `0` if at max. */
      snooze_refresh_at: number;
      /** Unix timestamp (seconds) of the next scheduled ad, or `0` if none/offline. */
      next_ad_at: number;
      /** Length in seconds of the scheduled upcoming ad break. */
      duration: number;
      /** Unix timestamp (seconds) of the last ad break, or `0` if none/offline. */
      last_ad_at: number;
      /** Remaining pre-roll free time in seconds, or `0` if not pre-roll free. */
      preroll_free_time: number;
    }[];
  }> {
    return this.client.request("GET", "/channels/ads?broadcaster_id=" + encodeURIComponent(broadcaster_id));
  }

  /**
   * Pushes back the timestamp of the upcoming automatic mid-roll ad by 5 minutes.
   *
   * Authorization:
   * 🤖: `channel:manage:ads`
   * 👤: `channel:manage:ads`
   *
   * @see https://dev.twitch.tv/docs/api/reference/ads/#snooze-next-ad
   * @param broadcaster_id The ID of the broadcaster (must match the `user_id` in the token).
   */
  snoozeNextAd(broadcaster_id: string): Promise<{
    data: {
      /** Number of snoozes remaining for the broadcaster. */
      snooze_count: number;
      /** Unix timestamp (seconds) when the broadcaster gains an additional snooze. */
      snooze_refresh_at: number;
      /** Unix timestamp (seconds) of the next scheduled ad. */
      next_ad_at: number;
    }[];
  }> {
    return this.client.request(
      "POST",
      "/channels/ads/schedule/snooze?broadcaster_id=" + encodeURIComponent(broadcaster_id),
    );
  }
}
