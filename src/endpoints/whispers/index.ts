import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Whispers API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/whispers/
 */
export class Whispers extends Endpoint {
  /**
   * Sends a whisper message to the specified user.
   *
   * Authorization:
   * 👤: `user:manage:whispers`
   *
   * @see https://dev.twitch.tv/docs/api/reference/whispers/#send-whisper
   */
  sendWhisper(params: {
    /** Sender user ID (must match the user ID in the token and have a verified phone number). */
    from_user_id: string;
    /** Recipient user ID. */
    to_user_id: string;
    /** Whisper message text (max 500 chars for new contacts, 10,000 chars if recipient whispered first). */
    message: string;
  }): Promise<void> {
    const endpoint = buildUrl("/whispers", {
      from_user_id: params.from_user_id,
      to_user_id: params.to_user_id,
    });
    return this.client.request("POST", endpoint, { message: params.message });
  }
}
