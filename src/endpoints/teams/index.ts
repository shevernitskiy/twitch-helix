import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Teams API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/teams/
 */
export class Teams extends Endpoint {
  /**
   * Gets information about the specified Twitch team.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/teams/#get-teams
   */
  getTeams(
    params:
      | {
          /** The name of the team to get. */
          name: string;
          /** The ID of the team to get; unavailable when `name` is specified. */
          id?: never;
        }
      | {
          /** The name of the team to get; unavailable when `id` is specified. */
          name?: never;
          /** The ID of the team to get. */
          id: string;
        },
  ): Promise<{
    /** A list that contains the single team that was requested. */
    data: {
      /** The list of team members; omitted if the team has no members. */
      users?: {
        /** An ID that identifies the user. */
        user_id: string;
        /** The user's login name. */
        user_login: string;
        /** The user's display name. */
        user_name: string;
      }[];
      /** A URL to the team's background image; null if the team has no background image set. */
      background_image_url: string | null;
      /** A URL to the team's banner; null if the team has no banner image set. */
      banner: string | null;
      /** The UTC date and time (RFC3339) of when the team was created. */
      created_at: string | null;
      /** The UTC date and time (RFC3339) of when the team was last updated. */
      updated_at: string | null;
      /** The team's description. It may contain formatting such as Markdown, HTML, and newline characters. */
      info: string;
      /** A URL to a thumbnail image of the team's logo; null if the team has no logo set. */
      thumbnail_url: string | null;
      /** The team's name. */
      team_name: string;
      /** The team's display name. */
      team_display_name: string;
      /** An ID that identifies the team. */
      id: string;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/teams", params));
  }

  /**
   * Gets the list of Twitch teams that the broadcaster is a member of.
   *
   * Authorization:
   * 🤖: no scopes
   * 👤: no scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/teams/#get-channel-teams
   */
  getChannelTeams(params: {
    /** The ID of the broadcaster whose teams to get. */
    broadcaster_id: string;
  }): Promise<{
    /** The list of teams that the broadcaster is a member of. */
    data: {
      /** An ID that identifies the broadcaster. */
      broadcaster_id: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** A URL to the team's background image; null if the team has no background image set. */
      background_image_url: string | null;
      /** A URL to the team's banner; null if the team has no banner image set. */
      banner: string | null;
      /** The UTC date and time (RFC3339) of when the team was created. */
      created_at: string | null;
      /** The UTC date and time (RFC3339) of when the team was last updated. */
      updated_at: string | null;
      /** The team's description. It may contain formatting such as Markdown, HTML, and newline characters. */
      info: string;
      /** A URL to a thumbnail image of the team's logo; null if the team has no logo set. */
      thumbnail_url: string | null;
      /** The team's name. */
      team_name: string;
      /** The team's display name. */
      team_display_name: string;
      /** An ID that identifies the team. */
      id: string;
    }[];
  }> {
    return this.client.request("GET", buildUrl("/teams/channel", params));
  }
}
