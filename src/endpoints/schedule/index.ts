import { buildUrl, Endpoint } from "../../core/endpoint.ts";

/**
 * Twitch Helix Schedule API endpoints.
 *
 * @see https://dev.twitch.tv/docs/api/reference/schedule/
 */
export class Schedule extends Endpoint {
  /**
   * Gets a broadcaster's streaming schedule.
   *
   * Authorization:
   * 🤖: app access token; no additional scopes
   * 👤: user access token; no additional scopes
   *
   * @see https://dev.twitch.tv/docs/api/reference/schedule/#get-channel-stream-schedule
   */
  getChannelStreamSchedule(params: {
    /** The ID of the broadcaster that owns the schedule to get. */
    broadcaster_id: string;
    /**
     * One or more schedule-segment IDs used to filter the schedule (maximum 100). When set,
     * `first` and `after` are ignored and the response has no cursor.
     */
    id?: string | string[];
    /**
     * The RFC3339 UTC date and time from which to start returning schedule segments,
     * including a segment that is already in progress. Defaults to the current UTC time.
     */
    start_time?: string;
    /** Not supported. */
    utc_offset?: number;
    /** The maximum number of schedule segments to return per page (1–25, default 20). */
    first?: number;
    /** The cursor used to get the next page of results. */
    after?: string;
  }): Promise<{
    /** The broadcaster's streaming schedule. */
    data: {
      /** The scheduled broadcasts in the broadcaster's schedule. */
      segments: {
        /** The ID that identifies the schedule segment. */
        id: string;
        /** The UTC date and time when the broadcast is scheduled to start. */
        start_time: string;
        /** The UTC date and time when the broadcast is scheduled to end, or `null` if it has no end time. */
        end_time: string | null;
        /** The broadcast's title. */
        title: string;
        /** The recurring segment's cancellation timestamp; equal to `end_time` when canceled, otherwise `null`. */
        canceled_until: string | null;
        /** The category that best represents the broadcast's content, or `null` if it has no category. */
        category: {
          /** The ID of the category that best represents the content the broadcaster plans to stream. */
          id: string;
          /** The name of the category that best represents the content the broadcaster plans to stream. */
          name: string;
        } | null;
        /** Whether the broadcast is a recurring broadcast. */
        is_recurring: boolean;
      }[];
      /** The ID of the broadcaster that owns the schedule. */
      broadcaster_id: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The dates when the broadcaster is on vacation, or `null` if vacation mode is disabled. */
      vacation: {
        /** The UTC date and time when the broadcaster's vacation starts. */
        start_time: string;
        /** The UTC date and time when the broadcaster's vacation ends. */
        end_time: string;
      } | null;
    };
    /** The pagination information for the response. */
    pagination: {
      /** The cursor used to get the next page of results. */
      cursor?: string;
    };
  }> {
    return this.client.request("GET", buildUrl("/schedule", params));
  }

  /**
   * Gets a broadcaster's streaming schedule as an iCalendar document.
   *
   * Authorization:
   * 🤖: no authorization required
   * 👤: no authorization required
   *
   * @see https://dev.twitch.tv/docs/api/reference/schedule/#get-channel-icalendar
   */
  getChanneliCalendar(params: {
    /** The ID of the broadcaster that owns the schedule to get. */
    broadcaster_id: string;
  }): Promise<string> {
    return this.client.request("GET", buildUrl("/schedule/icalendar", params));
  }

  /**
   * Adds a single or recurring broadcast to a broadcaster's schedule.
   *
   * A broadcaster's schedule may contain at most 365 segments.
   *
   * Authorization:
   * 👤: `channel:manage:schedule`
   *
   * @see https://dev.twitch.tv/docs/api/reference/schedule/#create-channel-stream-schedule-segment
   */
  createChannelStreamScheduleSegment(params: {
    /** The ID of the broadcaster that owns the schedule to update. */
    broadcaster_id: string;
    /** The RFC3339 date and time when the broadcast segment starts. */
    start_time: string;
    /** The IANA time zone in which the broadcast takes place. */
    timezone: string;
    /** The broadcast duration in minutes (30–1380). */
    duration: number;
    /**
     * Whether the broadcast recurs weekly; defaults to `false`. Only partners and affiliates
     * may add non-recurring broadcasts.
     */
    is_recurring?: boolean;
    /** The ID of the category that best represents the broadcast's content. */
    category_id?: string;
    /** The broadcast's title (maximum 140 characters). */
    title?: string;
  }): Promise<{
    /** The broadcaster's streaming schedule. */
    data: {
      /** The scheduled broadcasts in the broadcaster's schedule. */
      segments: {
        /** The ID that identifies the schedule segment. */
        id: string;
        /** The UTC date and time when the broadcast is scheduled to start. */
        start_time: string;
        /** The UTC date and time when the broadcast is scheduled to end. */
        end_time: string;
        /** The broadcast's title. */
        title: string;
        /** The recurring segment's cancellation timestamp; equal to `end_time` when canceled, otherwise `null`. */
        canceled_until: string | null;
        /** The category that best represents the broadcast's content, or `null` if it has no category. */
        category: {
          /** The ID of the category that best represents the content the broadcaster plans to stream. */
          id: string;
          /** The name of the category that best represents the content the broadcaster plans to stream. */
          name: string;
        } | null;
        /** Whether the broadcast is a recurring broadcast. */
        is_recurring: boolean;
      }[];
      /** The ID of the broadcaster that owns the schedule. */
      broadcaster_id: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The dates when the broadcaster is on vacation, or `null` if vacation mode is disabled. */
      vacation: {
        /** The UTC date and time when the broadcaster's vacation starts. */
        start_time: string;
        /** The UTC date and time when the broadcaster's vacation ends. */
        end_time: string;
      } | null;
    };
  }> {
    const { broadcaster_id, ...data } = params;
    return this.client.request("POST", buildUrl("/schedule/segment", { broadcaster_id }), data);
  }

  /**
   * Updates a scheduled broadcast segment.
   *
   * At least one field must be included in the request body. For recurring segments,
   * updating the title, category, duration, or timezone changes the entire recurring series.
   *
   * Authorization:
   * 👤: `channel:manage:schedule`
   *
   * @see https://dev.twitch.tv/docs/api/reference/schedule/#update-channel-stream-schedule-segment
   */
  updateChannelStreamScheduleSegment(
    params: {
      /** The ID of the broadcaster that owns the schedule segment to update. */
      broadcaster_id: string;
      /** The ID of the schedule segment to update. */
      id: string;
      /**
       * The RFC3339 date and time when the broadcast segment starts. Only partners and
       * affiliates may update this for non-recurring segments.
       */
      start_time?: string;
      /** The broadcast duration in minutes (30–1380). */
      duration?: number;
      /** The ID of the category that best represents the broadcast's content; use an empty string to remove it. */
      category_id?: string;
      /** The broadcast's title (maximum 140 characters). */
      title?: string;
      /**
       * Whether the broadcast is canceled. For recurring segments, Twitch cancels the first
       * segment after the current UTC time unless it is the next segment.
       */
      is_canceled?: boolean;
      /** The IANA time zone in which the broadcast takes place. */
      timezone?: string;
    } & (
      | {
          /**
           * The RFC3339 date and time when the broadcast segment starts. Only partners and
           * affiliates may update this for non-recurring segments.
           */
          start_time: string;
        }
      | {
          /** The broadcast duration in minutes (30–1380). */
          duration: number;
        }
      | {
          /** The ID of the category that best represents the broadcast's content; use an empty string to remove it. */
          category_id: string;
        }
      | {
          /** The broadcast's title (maximum 140 characters). */
          title: string;
        }
      | {
          /**
           * Whether the broadcast is canceled. For recurring segments, Twitch cancels the first
           * segment after the current UTC time unless it is the next segment.
           */
          is_canceled: boolean;
        }
      | {
          /** The IANA time zone in which the broadcast takes place. */
          timezone: string;
        }
    ),
  ): Promise<{
    /** The broadcaster's streaming schedule. */
    data: {
      /** The scheduled broadcasts in the broadcaster's schedule. */
      segments: {
        /** The ID that identifies the schedule segment. */
        id: string;
        /** The UTC date and time when the broadcast is scheduled to start. */
        start_time: string;
        /** The UTC date and time when the broadcast is scheduled to end. */
        end_time: string;
        /** The broadcast's title. */
        title: string;
        /** The recurring segment's cancellation timestamp; equal to `end_time` when canceled, otherwise `null`. */
        canceled_until: string | null;
        /** The category that best represents the broadcast's content, or `null` if it has no category. */
        category: {
          /** The ID of the category that best represents the content the broadcaster plans to stream. */
          id: string;
          /** The name of the category that best represents the content the broadcaster plans to stream. */
          name: string;
        } | null;
        /** Whether the broadcast is a recurring broadcast. */
        is_recurring: boolean;
      }[];
      /** The ID of the broadcaster that owns the schedule. */
      broadcaster_id: string;
      /** The broadcaster's display name. */
      broadcaster_name: string;
      /** The broadcaster's login name. */
      broadcaster_login: string;
      /** The dates when the broadcaster is on vacation, or `null` if vacation mode is disabled. */
      vacation: {
        /** The UTC date and time when the broadcaster's vacation starts. */
        start_time: string;
        /** The UTC date and time when the broadcaster's vacation ends. */
        end_time: string;
      } | null;
    };
  }> {
    const { broadcaster_id, id, ...data } = params;
    return this.client.request("PATCH", buildUrl("/schedule/segment", { broadcaster_id, id }), data);
  }

  /**
   * Removes a broadcast segment from a broadcaster's schedule.
   *
   * Authorization:
   * 👤: `channel:manage:schedule`
   *
   * @see https://dev.twitch.tv/docs/api/reference/schedule/#delete-channel-stream-schedule-segment
   */
  deleteChannelStreamScheduleSegment(params: {
    /** The ID of the broadcaster that owns the schedule. */
    broadcaster_id: string;
    /** The ID of the schedule segment to remove. */
    id: string;
  }): Promise<void> {
    return this.client.request("DELETE", buildUrl("/schedule/segment", params));
  }

  /**
   * Updates a broadcaster's schedule settings, such as vacation mode.
   *
   * When `is_vacation_enabled` is `true`, `vacation_start_time`, `vacation_end_time`,
   * and `timezone` are required.
   *
   * Authorization:
   * 👤: `channel:manage:schedule`
   *
   * @see https://dev.twitch.tv/docs/api/reference/schedule/#update-channel-stream-schedule
   */
  updateChannelStreamSchedule(
    params: {
      /** The ID of the broadcaster whose schedule settings to update. */
      broadcaster_id: string;
      /**
       * Whether the broadcaster has scheduled a vacation. When omitted, the other vacation
       * parameters are ignored and the schedule settings do not change.
       */
      is_vacation_enabled?: boolean;
      /** The RFC3339 UTC date and time when the vacation starts; required when vacation mode is enabled. */
      vacation_start_time?: string;
      /**
       * The RFC3339 UTC date and time when the vacation ends; required when vacation mode is
       * enabled. It must be later than the start time and no more than 5 years in the future.
       */
      vacation_end_time?: string;
      /** The IANA time zone from which the broadcaster broadcasts; required when vacation mode is enabled. */
      timezone?: string;
    } & (
      | {
          /** Whether the broadcaster has scheduled a vacation. */
          is_vacation_enabled: true;
          /** The RFC3339 UTC date and time when the vacation starts. */
          vacation_start_time: string;
          /** The RFC3339 UTC date and time when the vacation ends. */
          vacation_end_time: string;
          /** The IANA time zone from which the broadcaster broadcasts. */
          timezone: string;
        }
      | {
          /** Whether the broadcaster has scheduled a vacation. */
          is_vacation_enabled?: false;
        }
    ),
  ): Promise<void> {
    return this.client.request("PATCH", buildUrl("/schedule/settings", params));
  }
}
