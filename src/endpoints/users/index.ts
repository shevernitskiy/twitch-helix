import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Users API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/users/
 */
export class Users extends Endpoint {
  /**
   * Gets the authorization scopes that the specified user(s) have granted the application.
   *
   * Authorization:
   * 🤖: app access token (no scopes)
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#get-authorization-by-user
   * @param user_id User ID or list of user IDs (maximum 10).
   */
  getAuthorizationByUser(user_id: string | string[]): Promise<{
    data: {
      /** The user's ID. */
      user_id: string;
      /** The user's display name. */
      user_name: string;
      /** The user's login name. */
      user_login: string;
      /** Scopes the user has granted to the Client ID. */
      scopes: string[];
      /** Whether the specified user has authorized this application. */
      has_authorized: boolean;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/authorization/users", { user_id }));
  }

  /**
   * Gets information about one or more Twitch users.
   * Combined total of `id` and `login` values must not exceed 100.
   * If omitted with a user access token, returns the authenticated user.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes (optional `user:read:email` to include verified `email`)
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#get-users
   */
  getUsers(params?: {
    /** User ID or list of user IDs to look up (max 100 combined with `login`). */
    id?: string | string[];
    /** User login name or list of login names to look up (max 100 combined with `id`). */
    login?: string | string[];
  }): Promise<{
    data: {
      /** An ID that identifies the user. */
      id: string;
      /** The user's login name. */
      login: string;
      /** The user's display name. */
      display_name: string;
      /** The user's type (`"admin"`, `"global_mod"`, `"staff"`, or `""`). */
      type: "admin" | "global_mod" | "staff" | "";
      /** The broadcaster type (`"affiliate"`, `"partner"`, or `""`). */
      broadcaster_type: "affiliate" | "partner" | "";
      /** The user's channel description. */
      description: string;
      /** A URL to the user's profile image. */
      profile_image_url: string;
      /** A URL to the user's offline image. */
      offline_image_url: string;
      /**
       * Total channel view count.
       * @deprecated Deprecated by Twitch; data in this field is not valid.
       */
      view_count: number;
      /** The user's verified email address (only returned with `user:read:email` for the token owner). */
      email?: string;
      /** UTC date and time (RFC3339) when the user's account was created. */
      created_at: string;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/users", params));
  }

  /**
   * Updates the channel description of the user specified in the access token.
   *
   * Authorization:
   * 👤: `user:edit`
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#update-user
   * @param description The user's new description (maximum 300 characters; empty string removes it).
   */
  updateUser(description?: string): Promise<{
    data: {
      /** An ID that identifies the user. */
      id: string;
      /** The user's login name. */
      login: string;
      /** The user's display name. */
      display_name: string;
      /** The user's type (`"admin"`, `"global_mod"`, `"staff"`, or `""`). */
      type: "admin" | "global_mod" | "staff" | "";
      /** The broadcaster type (`"affiliate"`, `"partner"`, or `""`). */
      broadcaster_type: "affiliate" | "partner" | "";
      /** The user's channel description. */
      description: string;
      /** A URL to the user's profile image. */
      profile_image_url: string;
      /** A URL to the user's offline image. */
      offline_image_url: string;
      /**
       * Total channel view count.
       * @deprecated Deprecated by Twitch; data in this field is not valid.
       */
      view_count: number;
      /** The user's verified email address. */
      email?: string;
      /** UTC date and time (RFC3339) when the user's account was created. */
      created_at: string;
    }[];
  }> {
    const endpoint = description !== undefined ? "/users?description=" + encodeURIComponent(description) : "/users";
    return this.client.request("PUT", endpoint);
  }

  /**
   * Gets the list of users that the broadcaster has blocked.
   *
   * Authorization:
   * 👤: `user:read:blocked_users` or `user:manage:blocked_users`
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#get-user-block-list
   */
  getUserBlockList(params: {
    /** The ID of the broadcaster whose block list to retrieve. */
    broadcaster_id: string;
    /** Optional user ID(s) to check whether they are blocked. */
    user_id?: string | string[];
    /** Maximum number of items per page (1–100, default 20). */
    first?: number;
    /** Cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    data: {
      /** An ID that identifies the blocked user. */
      user_id: string;
      /** The blocked user's login name. */
      user_login: string;
      /** The blocked user's display name. */
      display_name: string;
    }[];
    pagination: {
      /** Cursor used to fetch the next page, omitted when no more pages remain. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/users/blocks", params));
  }

  /**
   * Blocks the specified user on behalf of the authenticated broadcaster.
   *
   * Authorization:
   * 👤: `user:manage:blocked_users`
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#block-user
   */
  blockUser(params: {
    /** The ID of the user to block. */
    target_user_id: string;
    /** The location where the harassment took place. */
    source_context?: "chat" | "whisper";
    /** The reason for blocking the user. */
    reason?: "spam" | "harassment" | "other";
  }): Promise<void> {
    return this.client.request("PUT", buildUrl("/users/blocks", params));
  }

  /**
   * Unblocks the specified user on behalf of the authenticated broadcaster.
   *
   * Authorization:
   * 👤: `user:manage:blocked_users`
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#unblock-user
   * @param target_user_id The ID of the user to unblock.
   */
  unblockUser(target_user_id: string): Promise<void> {
    return this.client.request("DELETE", "/users/blocks?target_user_id=" + encodeURIComponent(target_user_id));
  }

  /**
   * Gets the active extensions that the broadcaster has installed for each configuration.
   *
   * Authorization:
   * 🤖: no scopes (requires `user_id`)
   * 👤: no scopes (optional `user_id`; defaults to token user)
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#get-user-active-extensions
   * @param user_id The ID of the broadcaster whose active extensions to get.
   */
  getUserActiveExtensions(user_id?: string): Promise<{
    data: {
      /** Panel extension slots (`"1"`, `"2"`, `"3"`). */
      panel: Record<
        string,
        {
          /** Whether the extension is active in this slot. */
          active: boolean;
          /** An ID that identifies the extension (present when `active` is `true`). */
          id?: string;
          /** The extension's version (present when `active` is `true`). */
          version?: string;
          /** The extension's name (present when `active` is `true`). */
          name?: string;
        }
      >;
      /** Video-overlay extension slot (`"1"`). */
      overlay: Record<
        string,
        {
          /** Whether the extension is active in this slot. */
          active: boolean;
          /** An ID that identifies the extension (present when `active` is `true`). */
          id?: string;
          /** The extension's version (present when `active` is `true`). */
          version?: string;
          /** The extension's name (present when `active` is `true`). */
          name?: string;
        }
      >;
      /**
       * Video-component extension slots (`"1"`, `"2"`, `"3"`).
       * Always contains the keys `"1"`, `"2"`, and `"3"`; an inactive slot contains only `active`.
       */
      component: Record<
        "1" | "2" | "3",
        {
          /** Whether the extension is active in this slot. */
          active: boolean;
          /** An ID that identifies the extension (present when `active` is `true`). */
          id?: string;
          /** The extension's version (present when `active` is `true`). */
          version?: string;
          /** The extension's name (present when `active` is `true`). */
          name?: string;
          /** The x-coordinate where the extension is placed (present when `active` is `true`). */
          x?: number;
          /** The y-coordinate where the extension is placed (present when `active` is `true`). */
          y?: number;
        }
      >;
    };
  }> {
    const endpoint =
      user_id !== undefined ? "/users/extensions?user_id=" + encodeURIComponent(user_id) : "/users/extensions";
    return this.client.request("GET", endpoint);
  }

  /**
   * Updates an installed extension's activation state, ID, version, or component coordinates.
   *
   * Authorization:
   * 👤: `user:edit:broadcast` or `channel:manage:extensions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#update-user-extensions
   * @param data Dictionary of extension types (`panel`, `overlay`, `component`) keyed by slot number starting at `"1"`.
   */
  updateUserExtensions(data: {
    /** Panel extension slots to update. */
    panel?: Record<string, { active: boolean; id?: string; version?: string }>;
    /** Video-overlay extension slots to update. */
    overlay?: Record<string, { active: boolean; id?: string; version?: string }>;
    /** Video-component extension slots to update. */
    component?: Record<string, { active: boolean; id?: string; version?: string; x?: number; y?: number }>;
  }): Promise<{
    data: {
      /** Updated panel extension slots. */
      panel: Record<
        string,
        {
          active: boolean;
          id?: string;
          version?: string;
          name?: string;
        }
      >;
      /** Updated video-overlay extension slots. */
      overlay: Record<
        string,
        {
          active: boolean;
          id?: string;
          version?: string;
          name?: string;
        }
      >;
      /** Updated video-component extension slots. */
      component: Record<
        string,
        {
          active: boolean;
          id?: string;
          version?: string;
          name?: string;
          x?: number;
          y?: number;
        }
      >;
    };
  }> {
    return this.client.request("PUT", "/users/extensions", { data });
  }

  /**
   * Gets a list of all extensions (both active and inactive) that the user has installed.
   *
   * Authorization:
   * 👤: `user:read:broadcast`, `user:edit:broadcast`, or `channel:manage:extensions`
   *
   * @see https://dev.twitch.tv/docs/api/reference/users/#get-user-extensions
   */
  getUserExtensions(): Promise<{
    data: {
      /** An ID that identifies the extension. */
      id: string;
      /** The extension's version. */
      version: string;
      /** The extension's name. */
      name: string;
      /** Whether the extension is configured and can be activated. */
      can_activate: boolean;
      /** Extension types that can be activated for this extension. */
      type: ("component" | "mobile" | "panel" | "overlay")[];
    }[];
  }> {
    return this.client.request("GET", "/users/extensions/list");
  }
}
