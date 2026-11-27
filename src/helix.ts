import { ApiError, AuthError, BaseClient, type BaseClientOptions, type FetchLike } from "./core/base-client.ts";
import { Ads } from "./endpoints/ads/index.ts";
import { Analytics } from "./endpoints/analytics/index.ts";
import { Bits } from "./endpoints/bits/index.ts";
import { CCLs } from "./endpoints/ccls/index.ts";
import { ChannelPoints } from "./endpoints/channel_points/index.ts";
import { Channels } from "./endpoints/channels/index.ts";
import { Charity } from "./endpoints/charity/index.ts";
import { Chat } from "./endpoints/chat/index.ts";
import { Clips } from "./endpoints/clips/index.ts";
import { Conduits } from "./endpoints/conduits/index.ts";
import { Entitlements } from "./endpoints/entitlements/index.ts";
import { Eventsub } from "./endpoints/eventsub/index.ts";
import { Extensions } from "./endpoints/extensions/index.ts";
import { Games } from "./endpoints/games/index.ts";
import { Goals } from "./endpoints/goals/index.ts";
import { GuestStar } from "./endpoints/guest_star/index.ts";
import { HypeTrain } from "./endpoints/hypetrain/index.ts";
import { Moderation } from "./endpoints/moderation/index.ts";
import { Polls } from "./endpoints/polls/index.ts";
import { Predictions } from "./endpoints/predictions/index.ts";
import { Raids } from "./endpoints/raids/index.ts";
import { Schedule } from "./endpoints/schedule/index.ts";
import { Search } from "./endpoints/search/index.ts";
import { Streams } from "./endpoints/streams/index.ts";
import { Subscriptions } from "./endpoints/subscriptions/index.ts";
import { Teams } from "./endpoints/teams/index.ts";
import { Users } from "./endpoints/users/index.ts";
import { Videos } from "./endpoints/videos/index.ts";
import { Whispers } from "./endpoints/whispers/index.ts";

export { ApiError, AuthError, BaseClient, type BaseClientOptions, type FetchLike };
export type { AppToken, UserToken, ValidateToken } from "./types/api.ts";

/** Options accepted by {@link Helix}. */
export type HelixOptions = BaseClientOptions;

/**
 * Main entry point for the Twitch Helix API client.
 * Groups all Twitch Helix REST endpoints into typed resource namespaces.
 *
 * @see https://dev.twitch.tv/docs/api/reference/
 */
export class Helix {
  /** Underlying HTTP and OAuth token client. */
  readonly base: BaseClient;

  readonly ads: Ads;
  readonly analytics: Analytics;
  readonly bits: Bits;
  readonly channelPoints: ChannelPoints;
  readonly charity: Charity;
  readonly chat: Chat;
  readonly channels: Channels;
  readonly clips: Clips;
  readonly ccls: CCLs;
  readonly conduits: Conduits;
  readonly entitlements: Entitlements;
  readonly extensions: Extensions;
  readonly games: Games;
  readonly goals: Goals;
  readonly guestStar: GuestStar;
  readonly hypeTrain: HypeTrain;
  readonly moderation: Moderation;
  readonly polls: Polls;
  readonly predictions: Predictions;
  readonly raids: Raids;
  readonly schedule: Schedule;
  readonly search: Search;
  readonly streams: Streams;
  readonly subscriptions: Subscriptions;
  readonly teams: Teams;
  readonly eventsub: Eventsub;
  readonly users: Users;
  readonly videos: Videos;
  readonly whispers: Whispers;

  constructor(public readonly options: HelixOptions) {
    this.base = new BaseClient(options);

    this.ads = new Ads(this.base);
    this.analytics = new Analytics(this.base);
    this.bits = new Bits(this.base);
    this.channelPoints = new ChannelPoints(this.base);
    this.charity = new Charity(this.base);
    this.chat = new Chat(this.base);
    this.channels = new Channels(this.base);
    this.clips = new Clips(this.base);
    this.ccls = new CCLs(this.base);
    this.conduits = new Conduits(this.base);
    this.entitlements = new Entitlements(this.base);
    this.extensions = new Extensions(this.base);
    this.games = new Games(this.base);
    this.goals = new Goals(this.base);
    this.guestStar = new GuestStar(this.base);
    this.hypeTrain = new HypeTrain(this.base);
    this.moderation = new Moderation(this.base);
    this.polls = new Polls(this.base);
    this.predictions = new Predictions(this.base);
    this.raids = new Raids(this.base);
    this.schedule = new Schedule(this.base);
    this.search = new Search(this.base);
    this.streams = new Streams(this.base);
    this.subscriptions = new Subscriptions(this.base);
    this.teams = new Teams(this.base);
    this.eventsub = new Eventsub(this.base);
    this.users = new Users(this.base);
    this.videos = new Videos(this.base);
    this.whispers = new Whispers(this.base);
  }
}
