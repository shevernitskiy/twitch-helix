import { Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Content Classification Labels (CCLs) API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/ccls/
 */
export class CCLs extends Endpoint {
  /**
   * Gets information about Twitch content classification labels.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/ccls/#get-content-classification-labels
   * @param locale Locale code used to localize label names and descriptions (e.g., `"en-US"`).
   */
  getContentClassificationLabels(locale?: string): Promise<{
    data: {
      /** Unique identifier for the content classification label. */
      id: string;
      /** Localized description of the CCL. */
      description: string;
      /** Localized name of the CCL. */
      name: string;
    }[];
  }> {
    const endpoint =
      locale !== undefined
        ? "/content_classification_labels?locale=" + encodeURIComponent(locale)
        : "/content_classification_labels";
    return this.client.request("GET", endpoint);
  }
}
