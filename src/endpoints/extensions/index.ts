import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Extensions API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/extensions/
 */
export class Extensions extends Endpoint {
  /**
   * Gets an extension's Bits products.
   *
   * Authorization:
   * 🤖: app access token (the Client ID must identify the extension)
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#get-extension-bits-products
   */
  getExtensionBitsProducts(params?: {
    /** Whether to include disabled or expired products. The default is `false`. */
    should_include_all?: boolean;
  }): Promise<{
    /** The list of Bits products. */
    data: {
      /** Product SKU. */
      sku: string;
      /** Product cost, or `null` if the product has no cost. */
      cost: {
        /** Product price. */
        amount: number;
        /** Currency type. */
        type: "bits";
      } | null;
      /** Whether the product is in development. */
      in_development: boolean;
      /** Product display name. */
      display_name: string;
      /** Product expiration timestamp, or `null` if it does not expire. */
      expiration: string | null;
      /** Whether purchase events are broadcast to all extension instances. */
      is_broadcast: boolean;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/bits/extensions", params));
  }

  /**
   * Adds or updates an extension Bits product.
   *
   * Authorization:
   * 🤖: app access token (the Client ID must identify the extension)
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#update-extension-bits-product
   */
  updateExtensionBitsProduct(params: {
    /**
     * The product's SKU. It must be unique within the extension and may contain only alphanumeric
     * characters, dashes, underscores, and periods, with a maximum of 255 characters and no spaces.
     */
    sku: string;
    /** Product cost. */
    cost: {
      /** Product price in Bits (1–10,000). */
      amount: number;
      /** Currency type. */
      type: "bits";
    };
    /** The product's name as displayed in the extension. It must be valid UTF-8 and contain at most 255 bytes. */
    display_name: string;
    /** Whether the product is in development and unavailable for public use. The default is `false`. */
    in_development?: boolean;
    /**
     * The date and time, in RFC3339 format, when the product expires. If omitted, the product doesn't expire;
     * a date in the past disables the product.
     */
    expiration?: string;
    /**
     * Whether Bits product purchase events are broadcast to all instances of the extension on a channel.
     * The default is `false`.
     */
    is_broadcast?: boolean;
  }): Promise<{
    /** The list of Bits products. */
    data: {
      /** Product SKU. */
      sku: string;
      /** The product's cost information. */
      cost: {
        /** Product price. */
        amount: number;
        /** Currency type. */
        type: "bits";
      };
      /** Whether the product is in development. */
      in_development: boolean;
      /** Product display name. */
      display_name: string;
      /** Product expiration timestamp, or `null` if it does not expire. */
      expiration: string | null;
      /** Whether purchase events are broadcast to all extension instances. */
      is_broadcast: boolean;
    }[];
  }> {
    return this.client.request("PUT", "/bits/extensions", params);
  }

  /**
   * Gets information about an extension.
   *
   * Authorization:
   * 🔑: signed extension JWT with `role: "external"`; `user_id` must own the extension or be allowlisted
   * for a non-released version.
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#get-extensions
   */
  getExtensions(params: {
    /** Extension ID. */
    extension_id: string;
    /** Extension version. Defaults to the released version. */
    extension_version?: string;
  }): Promise<{
    /** A list containing the specified extension. */
    data: {
      /** Extension owner's name. */
      author_name: string;
      /** Whether the extension uses Bits. */
      bits_enabled: boolean;
      /** Whether users can install the extension. */
      can_install: boolean;
      /** Where the extension configuration is stored. */
      configuration_location: "hosted" | "custom" | "none";
      /** Extension description. */
      description: string;
      /** Extension Terms of Service URL. */
      eula_tos_url: string;
      /** Whether the extension supports chat. */
      has_chat_support: boolean;
      /** Default extension icon URL. */
      icon_url: string;
      /** Extension icon URLs keyed by size. */
      icon_urls: Record<string, string>;
      /** Extension ID. */
      id: string;
      /** Extension name. */
      name: string;
      /** Extension privacy policy URL. */
      privacy_policy_url: string;
      /** Whether the extension requests an explicit identity link. */
      request_identity_link: boolean;
      /** Marketplace screenshot URLs. */
      screenshot_urls: string[];
      /** Extension state. */
      state:
        | "Approved"
        | "Assets Uploaded"
        | "Deleted"
        | "Deprecated"
        | "In Review"
        | "Pending Action"
        | "Rejected"
        | "Released"
        | "Testing";
      /** Whether the extension can view subscription levels. */
      subscriptions_support_level: "none" | "optional";
      /** Short extension summary. */
      summary: string;
      /** Extension support email address. */
      support_email: string;
      /** Extension version. */
      version: string;
      /** Viewer-facing extension summary. */
      viewer_summary: string;
      /** Extension views keyed by slot type. */
      views: {
        /** Mobile view configuration. */
        mobile?: {
          /** HTML file shown to viewers on mobile devices. */
          viewer_url: string;
        };
        /** Panel view configuration. */
        panel?: {
          /** HTML file shown in the channel panel slot. */
          viewer_url: string;
          /** Panel height in pixels. */
          height: number;
          /** Whether the panel may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
        /** Video-overlay view configuration. */
        video_overlay?: {
          /** HTML file shown in the video-overlay slot. */
          viewer_url: string;
          /** Whether the overlay may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
        /** Video-component view configuration. */
        component?: {
          /** HTML file shown in the video-component slot. */
          viewer_url: string;
          /** Deprecated component aspect width. */
          aspect_width: number;
          /** Deprecated component aspect height. */
          aspect_height: number;
          /** Component aspect ratio width. */
          aspect_ratio_x: number;
          /** Component aspect ratio height. */
          aspect_ratio_y: number;
          /** Whether CSS zoom is used to scale the component. */
          autoscale: boolean;
          /** Base component width in pixels. */
          scale_pixels: number;
          /** Target component height as a percentage. */
          target_height: number;
          /** Deprecated component size. */
          size: number;
          /** Deprecated component zoom setting. */
          zoom: boolean;
          /** Deprecated component zoom width in pixels. */
          zoom_pixels: number;
          /** Whether the component may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
        /** Broadcaster configuration view. */
        config?: {
          /** HTML file shown to broadcasters during configuration. */
          viewer_url: string;
          /** Whether the configuration view may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
        /** Live dashboard configuration view. */
        live_config?: {
          /** HTML file shown in the dashboard Live module. */
          viewer_url: string;
          /** Whether the live configuration view may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
      };
      /** Allowlisted configuration URLs. */
      allowlisted_config_urls: string[];
      /** Allowlisted panel URLs. */
      allowlisted_panel_urls: string[];
    }[];
  }> {
    return this.client.request("GET", buildUrl("/extensions", params));
  }

  /**
   * Sends a chat message on behalf of an extension.
   *
   * Authorization:
   * 🔑: signed extension JWT with `role: "external"` or `role: "broadcaster"`; `user_id` must identify
   * the extension owner or the broadcaster in `broadcaster_id`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#send-extension-chat-message
   */
  sendExtensionChatMessage(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** Message text (maximum 280 characters). */
    text: string;
    /** Extension ID. */
    extension_id: string;
    /** Extension version. */
    extension_version: string;
  }): Promise<void> {
    const { broadcaster_id, ...data } = params;
    return this.client.request("POST", buildUrl("/extensions/chat", { broadcaster_id }), data);
  }

  /**
   * Gets one or more extension configuration segments.
   *
   * Authorization:
   * 🔑: signed extension JWT with `role: "external"`.
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#get-extension-configuration-segment
   */
  getExtensionConfigurationSegment(
    params:
      | {
          /** Extension ID. */
          extension_id: string;
          /** A segment type isn't specified, so the response is empty. */
          segment?: never;
          /** A broadcaster ID isn't allowed without a segment type. */
          broadcaster_id?: never;
        }
      | {
          /** Extension ID. */
          extension_id: string;
          /** The global configuration segment type. */
          segment: "global";
          /** A broadcaster ID isn't allowed for the global segment. */
          broadcaster_id?: never;
        }
      | {
          /** Extension ID. */
          extension_id: string;
          /** The broadcaster or developer configuration segment type. */
          segment: "broadcaster" | "developer";
          /** The ID of the broadcaster that installed the extension. */
          broadcaster_id: string;
        }
      | {
          /** Extension ID. */
          extension_id: string;
          /** The configuration segment types. */
          segment: ("broadcaster" | "developer" | "global")[];
          /** The ID of the broadcaster that installed the extension. It's required when the array contains a broadcaster or developer segment. */
          broadcaster_id?: string;
        },
  ): Promise<{
    /** The requested configuration segments. */
    data: {
      /** Configuration segment type. */
      segment: "broadcaster" | "developer" | "global";
      /** Broadcaster ID, or an empty string for the global segment. */
      broadcaster_id: string;
      /** Segment contents. */
      content: string;
      /** Segment version. */
      version: string;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/extensions/configurations", params));
  }

  /**
   * Updates an extension configuration segment.
   *
   * Authorization:
   * 🔑: signed extension JWT with `role: "external"`; `user_id` must identify the extension owner,
   * or the broadcaster in `broadcaster_id` when updating the broadcaster segment.
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#set-extension-configuration-segment
   */
  setExtensionConfigurationSegment(
    params:
      | {
          /** Extension ID. */
          extension_id: string;
          /** The configuration segment to update. */
          segment: "broadcaster" | "developer";
          /** The ID of the broadcaster that installed the extension. */
          broadcaster_id: string;
          /** The contents of the segment. This may be plain text or a string-encoded JSON object. */
          content?: string;
          /** The version number that identifies this definition of the segment's data. If omitted, it is saved as an empty string. */
          version?: string;
        }
      | {
          /** Extension ID. */
          extension_id: string;
          /** The configuration segment to update. */
          segment: "global";
          /** A broadcaster ID isn't allowed for the global segment. */
          broadcaster_id?: never;
          /** The contents of the segment. This may be plain text or a string-encoded JSON object. */
          content?: string;
          /** The version number that identifies this definition of the segment's data. If omitted, it is saved as an empty string. */
          version?: string;
        },
  ): Promise<void> {
    return this.client.request("PUT", "/extensions/configurations", params);
  }

  /**
   * Gets an extension's shared secrets.
   *
   * Authorization:
   * 🔑: signed extension JWT with `role: "external"`; `user_id` must identify the extension owner.
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#get-extension-secrets
   */
  getExtensionSecrets(params: {
    /** Extension ID. */
    extension_id: string;
  }): Promise<{
    /** The list of shared secrets. */
    data: {
      /** Secret data format version. */
      format_version: number;
      /** Shared secrets. */
      secrets: {
        /** Base64-encoded secret. */
        content: string;
        /** Timestamp when the secret becomes active. */
        active_at: string;
        /** Timestamp when the secret expires. */
        expires_at: string;
      }[];
    }[];
  }> {
    return this.client.request("GET", buildUrl("/extensions/jwt/secrets", params));
  }

  /**
   * Creates a shared secret for signing extension JWTs.
   *
   * Authorization:
   * 🔑: signed extension JWT with `role: "external"`; `user_id` must identify the extension owner.
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#create-extension-secret
   */
  createExtensionSecret(params: {
    /** Extension ID. */
    extension_id: string;
    /** Delay before activating the secret in seconds (minimum 300). The default is 300. */
    delay?: number;
  }): Promise<{
    /** The list of shared secrets. */
    data: {
      /** Secret data format version. */
      format_version: number;
      /** Shared secrets. */
      secrets: {
        /** Base64-encoded secret. */
        content: string;
        /** Timestamp when the secret becomes active. */
        active_at: string;
        /** Timestamp when the secret expires. */
        expires_at: string;
      }[];
    }[];
  }> {
    return this.client.request("POST", buildUrl("/extensions/jwt/secrets", params));
  }

  /**
   * Gets live channels that have installed an extension.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#get-extension-live-channels
   */
  getExtensionLiveChannels(params: {
    /** Extension ID. */
    extension_id: string;
    /** Maximum number of channels per page (1–100). The default is 20. */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The broadcasters who are live and have installed or activated the extension. */
    data: {
      /** Broadcaster ID. */
      broadcaster_id: string;
      /** Broadcaster's display name. */
      broadcaster_name: string;
      /** Game name. */
      game_name: string;
      /** Game ID, or an empty string if unavailable. */
      game_id: string;
      /** Stream title. */
      title: string;
    }[];
    /** The cursor used to page through the results. This field is empty when there are no more pages. */
    pagination: string;
  }> {
    return this.client.request("GET", buildUrl("/extensions/live", params));
  }

  /**
   * Sends a PubSub message to viewers.
   *
   * Authorization:
   * 🔑: signed extension JWT with `role: "external"`, `channel_id`, and `pubsub_perms`.
   * `channel_id` must match `broadcaster_id`, or be `all` for a global broadcast.
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#send-extension-pubsub-message
   */
  sendExtensionPubSubMessage(
    params:
      | {
          /** The target of the message. */
          target: ("broadcast" | "global" | `whisper-${string}`)[];
          /** A broadcaster ID isn't allowed for a global broadcast. */
          broadcaster_id?: never;
          /** Whether to broadcast to all channels where the extension is active. */
          is_global_broadcast: true;
          /** The message to send. This may be plain text or a string-encoded JSON object and may contain at most 5 KB. */
          message: string;
        }
      | {
          /** The target of the message. */
          target: ("broadcast" | "global" | `whisper-${string}`)[];
          /** The ID of the broadcaster to send the message to. */
          broadcaster_id: string;
          /** Whether to broadcast to all channels where the extension is active. The default is `false`. */
          is_global_broadcast?: false;
          /** The message to send. This may be plain text or a string-encoded JSON object and may contain at most 5 KB. */
          message: string;
        },
  ): Promise<void> {
    return this.client.request("POST", "/extensions/pubsub", params);
  }

  /**
   * Gets a released extension.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#get-released-extensions
   */
  getReleasedExtensions(params: {
    /** Extension ID. */
    extension_id: string;
    /** Extension version. Defaults to the released version. */
    extension_version?: string;
  }): Promise<{
    /** A list containing the specified extension. */
    data: {
      /** Extension owner's name. */
      author_name: string;
      /** Whether the extension uses Bits. */
      bits_enabled: boolean;
      /** Whether users can install the extension. */
      can_install: boolean;
      /** Where the extension configuration is stored. */
      configuration_location: "hosted" | "custom" | "none";
      /** Extension description. */
      description: string;
      /** Extension Terms of Service URL. */
      eula_tos_url: string;
      /** Whether the extension supports chat. */
      has_chat_support: boolean;
      /** Default extension icon URL. */
      icon_url: string;
      /** Extension icon URLs keyed by size. */
      icon_urls: Record<string, string>;
      /** Extension ID. */
      id: string;
      /** Extension name. */
      name: string;
      /** Extension privacy policy URL. */
      privacy_policy_url: string;
      /** Whether the extension requests an explicit identity link. */
      request_identity_link: boolean;
      /** Marketplace screenshot URLs. */
      screenshot_urls: string[];
      /** Released extension state. */
      state: "Released";
      /** Whether the extension can view subscription levels. */
      subscriptions_support_level: "none" | "optional";
      /** Short extension summary. */
      summary: string;
      /** Extension support email address. */
      support_email: string;
      /** Extension version. */
      version: string;
      /** Viewer-facing extension summary. */
      viewer_summary: string;
      /** Extension views keyed by slot type. */
      views: {
        /** Mobile view configuration. */
        mobile?: {
          /** HTML file shown to viewers on mobile devices. */
          viewer_url: string;
        };
        /** Panel view configuration. */
        panel?: {
          /** HTML file shown in the channel panel slot. */
          viewer_url: string;
          /** Panel height in pixels. */
          height: number;
          /** Whether the panel may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
        /** Video-overlay view configuration. */
        video_overlay?: {
          /** HTML file shown in the video-overlay slot. */
          viewer_url: string;
          /** Whether the overlay may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
        /** Video-component view configuration. */
        component?: {
          /** HTML file shown in the video-component slot. */
          viewer_url: string;
          /** Deprecated component aspect width. */
          aspect_width: number;
          /** Deprecated component aspect height. */
          aspect_height: number;
          /** Component aspect ratio width. */
          aspect_ratio_x: number;
          /** Component aspect ratio height. */
          aspect_ratio_y: number;
          /** Whether CSS zoom is used to scale the component. */
          autoscale: boolean;
          /** Base component width in pixels. */
          scale_pixels: number;
          /** Target component height as a percentage. */
          target_height: number;
          /** Deprecated component size. */
          size: number;
          /** Deprecated component zoom setting. */
          zoom: boolean;
          /** Deprecated component zoom width in pixels. */
          zoom_pixels: number;
          /** Whether the component may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
        /** Broadcaster configuration view. */
        config?: {
          /** HTML file shown to broadcasters during configuration. */
          viewer_url: string;
          /** Whether the configuration view may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
        /** Live dashboard configuration view. */
        live_config?: {
          /** HTML file shown in the dashboard Live module. */
          viewer_url: string;
          /** Whether the live configuration view may link to non-Twitch domains. */
          can_link_external_content: boolean;
        };
      };
      /** Allowlisted configuration URLs. */
      allowlisted_config_urls: string[];
      /** Allowlisted panel URLs. */
      allowlisted_panel_urls: string[];
    }[];
  }> {
    return this.client.request("GET", buildUrl("/extensions/released", params));
  }

  /**
   * Updates an extension's required configuration string.
   *
   * Authorization:
   * 🔑: signed extension JWT with `role: "external"`; `user_id` must identify the extension owner.
   *
   * @see https://dev.twitch.tv/docs/api/reference/extensions/#set-extension-required-configuration
   */
  setExtensionRequiredConfiguration(params: {
    /** Broadcaster ID. */
    broadcaster_id: string;
    /** Extension ID. */
    extension_id: string;
    /** Extension version. */
    extension_version: string;
    /** Required configuration string. */
    required_configuration: string;
  }): Promise<void> {
    const { broadcaster_id, ...data } = params;
    return this.client.request("PUT", buildUrl("/extensions/required_configuration", { broadcaster_id }), data);
  }
}
