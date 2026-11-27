import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Charity API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/charity/
 */
export class Charity extends Endpoint {
  /**
   * Gets information about the charity campaign that a broadcaster is currently running.
   *
   * Authorization:
   * 👤: `channel:read:charity`
   *
   * @see https://dev.twitch.tv/docs/api/reference/charity/#get-charity-campaign
   * @param broadcaster_id The ID of the broadcaster running the campaign (must match token user).
   */
  getCharityCampaign(broadcaster_id: string): Promise<{
    data: {
      /** An ID that identifies the charity campaign. */
      id: string;
      /** The ID of the broadcaster running the campaign. */
      broadcaster_id: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** The charity's name. */
      charity_name: string;
      /** A description of the charity. */
      charity_description: string;
      /** URL to the charity's logo image. */
      charity_logo: string;
      /** URL to the charity's website. */
      charity_website: string;
      /** Current total donations received. */
      current_amount: {
        /** Monetary amount in minor currency units (e.g., cents). */
        value: number;
        /** Number of decimal places used in `value`. */
        decimal_places: number;
        /** ISO 4217 three-letter currency code. */
        currency: string;
      };
      /** Fundraising goal (`value` is `0` if not set). */
      target_amount: {
        /** Monetary amount in minor currency units (e.g., cents). */
        value: number;
        /** Number of decimal places used in `value`. */
        decimal_places: number;
        /** ISO 4217 three-letter currency code. */
        currency: string;
      };
    }[];
  }> {
    return this.client.request("GET", "/charity/campaigns?broadcaster_id=" + encodeURIComponent(broadcaster_id));
  }

  /**
   * Gets the list of donations made to the broadcaster's active charity campaign.
   *
   * Authorization:
   * 👤: `channel:read:charity`
   *
   * @see https://dev.twitch.tv/docs/api/reference/charity/#get-charity-campaign-donations
   */
  getCharityCampaignDonations(params: {
    /** The ID of the broadcaster running the campaign (must match token user). */
    broadcaster_id: string;
    /** Maximum number of items per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** Unique donation ID. */
      id: string;
      /** ID of the charity campaign. */
      campaign_id: string;
      /** ID of the user who donated. */
      user_id: string;
      /** The donor's login name. */
      user_login: string;
      /** The donor's display name. */
      user_name: string;
      /** Donation amount. */
      amount: {
        /** Monetary amount in minor currency units (e.g., cents). */
        value: number;
        /** Number of decimal places used in `value`. */
        decimal_places: number;
        /** ISO 4217 three-letter currency code. */
        currency: string;
      };
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/charity/donations", params));
  }
}
