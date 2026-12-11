import { describe, expect, it } from "bun:test";

import { BaseClient, type FetchLike } from "../src/core/base-client.ts";
import { Ads } from "../src/endpoints/ads/index.ts";
import { Analytics } from "../src/endpoints/analytics/index.ts";
import { Bits } from "../src/endpoints/bits/index.ts";
import { CCLs } from "../src/endpoints/ccls/index.ts";
import { ChannelPoints } from "../src/endpoints/channel_points/index.ts";
import { Channels } from "../src/endpoints/channels/index.ts";
import { Charity } from "../src/endpoints/charity/index.ts";
import { Chat } from "../src/endpoints/chat/index.ts";
import { Clips } from "../src/endpoints/clips/index.ts";
import { Conduits } from "../src/endpoints/conduits/index.ts";
import { Entitlements } from "../src/endpoints/entitlements/index.ts";
import { Extensions } from "../src/endpoints/extensions/index.ts";
import { Games } from "../src/endpoints/games/index.ts";
import { Goals } from "../src/endpoints/goals/index.ts";
import { GuestStar } from "../src/endpoints/guest_star/index.ts";
import { HypeTrain } from "../src/endpoints/hypetrain/index.ts";
import { Moderation } from "../src/endpoints/moderation/index.ts";
import { Polls } from "../src/endpoints/polls/index.ts";
import { Predictions } from "../src/endpoints/predictions/index.ts";
import { Raids } from "../src/endpoints/raids/index.ts";
import { Schedule } from "../src/endpoints/schedule/index.ts";
import { Search } from "../src/endpoints/search/index.ts";
import { Streams } from "../src/endpoints/streams/index.ts";
import { Subscriptions } from "../src/endpoints/subscriptions/index.ts";
import { Teams } from "../src/endpoints/teams/index.ts";
import { Users } from "../src/endpoints/users/index.ts";
import { Videos } from "../src/endpoints/videos/index.ts";
import { Whispers } from "../src/endpoints/whispers/index.ts";

function createTestClients() {
  const requests: { method: string; url: string; body?: string }[] = [];
  const mockFetch: FetchLike = async (input, init) => {
    requests.push({
      method: init?.method ?? "GET",
      url: String(input),
      body: typeof init?.body === "string" ? init.body : undefined,
    });
    return new Response(JSON.stringify({ data: [] }), { status: 200 });
  };

  const base = new BaseClient({
    clientId: "cid",
    clientSecret: "csec",
    token: { access_token: "tok", expires_at: Date.now() + 60_000 },
    fetch: mockFetch,
  });

  return {
    requests,
    ads: new Ads(base),
    analytics: new Analytics(base),
    bits: new Bits(base),
    ccls: new CCLs(base),
    channelPoints: new ChannelPoints(base),
    channels: new Channels(base),
    charity: new Charity(base),
    chat: new Chat(base),
    clips: new Clips(base),
    conduits: new Conduits(base),
    entitlements: new Entitlements(base),
    extensions: new Extensions(base),
    games: new Games(base),
    goals: new Goals(base),
    guestStar: new GuestStar(base),
    hypetrain: new HypeTrain(base),
    moderation: new Moderation(base),
    polls: new Polls(base),
    predictions: new Predictions(base),
    raids: new Raids(base),
    schedule: new Schedule(base),
    search: new Search(base),
    streams: new Streams(base),
    subscriptions: new Subscriptions(base),
    teams: new Teams(base),
    users: new Users(base),
    videos: new Videos(base),
    whispers: new Whispers(base),
  };
}

describe("Users endpoint", () => {
  it("builds requests for all Users endpoints", async () => {
    const { requests, users } = createTestClients();

    await users.getAuthorizationByUser(["1", "2"]);
    await users.getUsers();
    await users.getUsers({ id: "10", login: ["alice", "bob"] });
    await users.updateUser("hello world");
    await users.getUserBlockList({ broadcaster_id: "10", first: 50, after: "cur" });
    await users.blockUser({ target_user_id: "20", source_context: "chat", reason: "spam" });
    await users.unblockUser("20");
    await users.getUserActiveExtensions("10");
    await users.updateUserExtensions({ panel: { "1": { active: true, id: "ext1", version: "1.0.0" } } });
    await users.getUserExtensions();

    expect(requests).toEqual([
      { method: "GET", url: "https://api.twitch.tv/helix/authorization/users?user_id=1&user_id=2", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/users", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/users?id=10&login=alice&login=bob",
        body: undefined,
      },
      { method: "PUT", url: "https://api.twitch.tv/helix/users?description=hello%20world", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/users/blocks?broadcaster_id=10&first=50&after=cur",
        body: undefined,
      },
      {
        method: "PUT",
        url: "https://api.twitch.tv/helix/users/blocks?target_user_id=20&source_context=chat&reason=spam",
        body: undefined,
      },
      { method: "DELETE", url: "https://api.twitch.tv/helix/users/blocks?target_user_id=20", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/users/extensions?user_id=10", body: undefined },
      {
        method: "PUT",
        url: "https://api.twitch.tv/helix/users/extensions",
        body: '{"data":{"panel":{"1":{"active":true,"id":"ext1","version":"1.0.0"}}}}',
      },
      { method: "GET", url: "https://api.twitch.tv/helix/users/extensions/list", body: undefined },
    ]);
  });
});

describe("Streams endpoint", () => {
  it("builds requests for all Streams endpoints", async () => {
    const { requests, streams } = createTestClients();

    await streams.getStreams();
    await streams.getStreams({ user_id: ["1", "2"], type: "live", language: "en", first: 10 });
    await streams.getFollowedStreams({ user_id: "1", first: 25, after: "next" });
    await streams.getStreamKey("1");
    await streams.getStreamMarkers({ video_id: "999", first: 5 });
    await streams.createStreamMarker({ user_id: "1", description: "boss down" });

    expect(requests).toEqual([
      { method: "GET", url: "https://api.twitch.tv/helix/streams", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/streams?user_id=1&user_id=2&type=live&language=en&first=10",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/streams/followed?user_id=1&first=25&after=next",
        body: undefined,
      },
      { method: "GET", url: "https://api.twitch.tv/helix/streams/key?broadcaster_id=1", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/streams/markers?video_id=999&first=5", body: undefined },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/streams/markers",
        body: '{"user_id":"1","description":"boss down"}',
      },
    ]);
  });
});

describe("Ads, Channels, Clips, Games, Whispers endpoints", () => {
  it("builds requests for Ads endpoints", async () => {
    const { requests, ads } = createTestClients();

    await ads.startCommercial({ broadcaster_id: "1", length: 60 });
    await ads.getAdSchedule("1");
    await ads.snoozeNextAd("1");

    expect(requests).toEqual([
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/channels/commercial",
        body: '{"broadcaster_id":"1","length":60}',
      },
      { method: "GET", url: "https://api.twitch.tv/helix/channels/ads?broadcaster_id=1", body: undefined },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/channels/ads/schedule/snooze?broadcaster_id=1",
        body: undefined,
      },
    ]);
  });

  it("builds requests for Channels endpoints", async () => {
    const { requests, channels } = createTestClients();

    await channels.getChannelInformation(["1", "2"]);
    await channels.modifyChannelInformation("1", { title: "New Title", is_branded_content: false });
    await channels.getChannelEditors("1");
    await channels.getFollowedChannels({ user_id: "1", first: 10 });
    await channels.getChannelFollowers({ broadcaster_id: "1", user_id: "2" });

    expect(requests).toEqual([
      { method: "GET", url: "https://api.twitch.tv/helix/channels?broadcaster_id=1&broadcaster_id=2", body: undefined },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/channels?broadcaster_id=1",
        body: '{"title":"New Title","is_branded_content":false}',
      },
      { method: "GET", url: "https://api.twitch.tv/helix/channels/editors?broadcaster_id=1", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/channels/followed?user_id=1&first=10", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/channels/followers?broadcaster_id=1&user_id=2",
        body: undefined,
      },
    ]);
  });

  it("builds requests for Clips, Games, and Whispers endpoints", async () => {
    const { requests, clips, games, whispers } = createTestClients();

    await clips.getClips({ id: ["c1", "c2"], is_featured: true });
    await clips.createClip({ broadcaster_id: "1", title: "Pog", duration: 15.5 });
    await clips.getClipsDownload({ editor_id: "1", broadcaster_id: "1", clip_id: ["c1", "c2"] });
    await clips.createClipFromVOD({
      editor_id: "1",
      broadcaster_id: "1",
      vod_id: "v1",
      vod_offset: 120,
      title: "VOD Clip",
    });
    await games.getGames({ id: "33214", name: ["Just Chatting"] });
    await games.getTopGames({ first: 5, after: "cur" });
    await whispers.sendWhisper({ from_user_id: "1", to_user_id: "2", message: "hi" });

    expect(requests).toEqual([
      { method: "GET", url: "https://api.twitch.tv/helix/clips?id=c1&id=c2&is_featured=true", body: undefined },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/clips?broadcaster_id=1&title=Pog&duration=15.5",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/clips/downloads?editor_id=1&broadcaster_id=1&clip_id=c1&clip_id=c2",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/videos/clips?editor_id=1&broadcaster_id=1&vod_id=v1&vod_offset=120&title=VOD%20Clip",
        body: undefined,
      },
      { method: "GET", url: "https://api.twitch.tv/helix/games?id=33214&name=Just%20Chatting", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/games/top?first=5&after=cur", body: undefined },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/whispers?from_user_id=1&to_user_id=2",
        body: '{"message":"hi"}',
      },
    ]);
  });
});

describe("Analytics, CCLs, Charity, Entitlements, Goals, HypeTrain, Polls, Predictions, Raids, Search endpoints", () => {
  it("builds requests for Analytics, CCLs, Charity, Entitlements, Goals, and HypeTrain", async () => {
    const { requests, analytics, ccls, charity, entitlements, goals, hypetrain } = createTestClients();

    await analytics.getExtensionAnalytics({ extension_id: "e1", type: "overview_v2", first: 5 });
    await analytics.getGameAnalytics();
    await ccls.getContentClassificationLabels("en-US");
    await ccls.getContentClassificationLabels();
    await charity.getCharityCampaign("1");
    await charity.getCharityCampaignDonations({ broadcaster_id: "1", first: 10 });
    await entitlements.getDropsEntitlements({ id: ["d1", "d2"], fulfillment_status: "CLAIMED" });
    await entitlements.updateDropsEntitlements({ entitlement_ids: ["d1"], fulfillment_status: "FULFILLED" });
    await goals.getCreatorGoals("1");
    await hypetrain.getHypeTrainStatus("1");

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/analytics/extensions?extension_id=e1&type=overview_v2&first=5",
        body: undefined,
      },
      { method: "GET", url: "https://api.twitch.tv/helix/analytics/games", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/content_classification_labels?locale=en-US", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/content_classification_labels", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/charity/campaigns?broadcaster_id=1", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/charity/donations?broadcaster_id=1&first=10",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/entitlements/drops?id=d1&id=d2&fulfillment_status=CLAIMED",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/entitlements/drops",
        body: '{"entitlement_ids":["d1"],"fulfillment_status":"FULFILLED"}',
      },
      { method: "GET", url: "https://api.twitch.tv/helix/goals?broadcaster_id=1", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/hypetrain/status?broadcaster_id=1", body: undefined },
    ]);
  });

  it("builds requests for Polls, Predictions, Raids, and Search", async () => {
    const { requests, polls, predictions, raids, search } = createTestClients();

    await polls.getPolls({ broadcaster_id: "1", id: ["p1", "p2"], first: 5 });
    await polls.createPoll({
      broadcaster_id: "1",
      title: "Next?",
      choices: [{ title: "A" }, { title: "B" }],
      duration: 60,
    });
    await polls.endPoll({ broadcaster_id: "1", id: "p1", status: "TERMINATED" });
    await predictions.getPredictions({ broadcaster_id: "1", id: "pr1" });
    await predictions.createPrediction({
      broadcaster_id: "1",
      title: "Win?",
      outcomes: [{ title: "Yes" }, { title: "No" }],
      prediction_window: 120,
    });
    await predictions.endPrediction({
      broadcaster_id: "1",
      id: "pr1",
      status: "RESOLVED",
      winning_outcome_id: "o1",
    });
    await raids.startRaid({ from_broadcaster_id: "1", to_broadcaster_id: "2" });
    await raids.cancelRaid("1");
    await search.searchCategories({ query: "#art", first: 10 });
    await search.searchChannels({ query: "twitch", live_only: true });

    expect(requests).toEqual([
      { method: "GET", url: "https://api.twitch.tv/helix/polls?broadcaster_id=1&id=p1&id=p2&first=5", body: undefined },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/polls",
        body: '{"broadcaster_id":"1","title":"Next?","choices":[{"title":"A"},{"title":"B"}],"duration":60}',
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/polls",
        body: '{"broadcaster_id":"1","id":"p1","status":"TERMINATED"}',
      },
      { method: "GET", url: "https://api.twitch.tv/helix/predictions?broadcaster_id=1&id=pr1", body: undefined },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/predictions",
        body: '{"broadcaster_id":"1","title":"Win?","outcomes":[{"title":"Yes"},{"title":"No"}],"prediction_window":120}',
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/predictions",
        body: '{"broadcaster_id":"1","id":"pr1","status":"RESOLVED","winning_outcome_id":"o1"}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/raids?from_broadcaster_id=1&to_broadcaster_id=2",
        body: undefined,
      },
      { method: "DELETE", url: "https://api.twitch.tv/helix/raids?broadcaster_id=1", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/search/categories?query=%23art&first=10", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/search/channels?query=twitch&live_only=true",
        body: undefined,
      },
    ]);
  });
});

describe("Bits endpoint", () => {
  it("builds requests for all Bits endpoints", async () => {
    const { requests, bits } = createTestClients();

    await bits.getBitsLeaderboard({ count: 2, period: "week", started_at: "2026-01-01T00:00:00Z", user_id: "u1" });
    await bits.getCheermotes({ broadcaster_id: "b1" });
    await bits.getCustomPowerUps({ broadcaster_id: "b1", id: ["p1", "p2"] });
    await bits.createCustomPowerUp({ broadcaster_id: "b1", title: "Horde", bits: 100, prompt: "Say it" });
    await bits.updateCustomPowerUp({ broadcaster_id: "b1", id: "p1", is_enabled: false, bits: 200 });
    await bits.deleteCustomPowerUp({ broadcaster_id: "b1", id: "p1" });
    await bits.getExtensionTransactions({ extension_id: "e1", id: ["t1"], first: 5, after: "cursor" });

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/bits/leaderboard?count=2&period=week&started_at=2026-01-01T00%3A00%3A00Z&user_id=u1",
        body: undefined,
      },
      { method: "GET", url: "https://api.twitch.tv/helix/bits/cheermotes?broadcaster_id=b1", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/bits/custom_power_ups?broadcaster_id=b1&id=p1&id=p2",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/bits/custom_power_ups?broadcaster_id=b1",
        body: '{"title":"Horde","bits":100,"prompt":"Say it"}',
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/bits/custom_power_ups?broadcaster_id=b1&id=p1",
        body: '{"is_enabled":false,"bits":200}',
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/bits/custom_power_ups?broadcaster_id=b1&id=p1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/extensions/transactions?extension_id=e1&id=t1&first=5&after=cursor",
        body: undefined,
      },
    ]);
  });
});

describe("Channel Points endpoint", () => {
  it("builds requests for all Channel Points endpoints", async () => {
    const { requests, channelPoints } = createTestClients();

    await channelPoints.getCustomReward({ broadcaster_id: "b1", id: ["r1", "r2"], only_manageable_rewards: true });
    await channelPoints.createCustomReward({ broadcaster_id: "b1", title: "Hydrate", cost: 100, prompt: "Drink" });
    await channelPoints.updateCustomReward({ broadcaster_id: "b1", id: "r1", cost: 200, is_enabled: false });
    await channelPoints.deleteCustomReward({ broadcaster_id: "b1", id: "r1" });
    await channelPoints.getCustomRewardRedemption({
      broadcaster_id: "b1",
      reward_id: "r1",
      id: ["red1"],
      status: "UNFULFILLED",
      sort: "NEWEST",
      first: 10,
      after: "cursor",
    });
    await channelPoints.updateRedemptionStatus({
      id: ["red1", "red2"],
      broadcaster_id: "b1",
      reward_id: "r1",
      status: "FULFILLED",
    });

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=b1&id=r1&id=r2&only_manageable_rewards=true",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=b1",
        body: '{"title":"Hydrate","cost":100,"prompt":"Drink"}',
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=b1&id=r1",
        body: '{"cost":200,"is_enabled":false}',
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/channel_points/custom_rewards?broadcaster_id=b1&id=r1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/channel_points/custom_rewards/redemptions?broadcaster_id=b1&reward_id=r1&id=red1&status=UNFULFILLED&sort=NEWEST&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/channel_points/custom_rewards/redemptions?id=red1&id=red2&broadcaster_id=b1&reward_id=r1",
        body: '{"status":"FULFILLED"}',
      },
    ]);
  });
});

describe("Chat endpoint", () => {
  it("builds requests for all Chat endpoints", async () => {
    const { requests, chat } = createTestClients();

    await chat.sendChatAnnouncement({
      broadcaster_id: "b1",
      moderator_id: "m1",
      message: "Hello",
      color: "purple",
      for_source_only: true,
    });
    await chat.getChannelChatBadges({ broadcaster_id: "b1" });
    await chat.getGlobalChatBadges();
    await chat.getChatters({ broadcaster_id: "b1", moderator_id: "m1", first: 100, after: "cursor" });
    await chat.getUserChatColor({ user_id: ["u1", "u2"] });
    await chat.updateUserChatColor({ user_id: "u1", color: "blue" });
    await chat.getChannelEmotes({ broadcaster_id: "b1" });
    await chat.getGlobalEmotes();
    await chat.getEmoteSets({ emote_set_id: ["s1", "s2"] });
    await chat.getUserEmotes({ user_id: "u1", broadcaster_id: "b1", after: "cursor" });
    await chat.sendChatMessage({
      broadcaster_id: "b1",
      sender_id: "u1",
      message: "Hi",
      reply_parent_message_id: "m1",
      for_source_only: false,
      pin: false,
    });
    await chat.getPinnedChatMessage({ broadcaster_id: "b1", moderator_id: "m1" });
    await chat.pinChatMessage({ broadcaster_id: "b1", moderator_id: "m1", message_id: "msg1", duration_seconds: 300 });
    await chat.updatePinnedChatMessage({
      broadcaster_id: "b1",
      moderator_id: "m1",
      message_id: "msg1",
      duration_seconds: 600,
    });
    await chat.unpinChatMessage({ broadcaster_id: "b1", moderator_id: "m1", message_id: "msg1" });
    await chat.getChatSettings({ broadcaster_id: "b1", moderator_id: "m1" });
    await chat.updateChatSettings({ broadcaster_id: "b1", moderator_id: "m1", follower_mode: true });
    await chat.sendShoutout({ from_broadcaster_id: "b1", to_broadcaster_id: "b2", moderator_id: "m1" });
    await chat.getSharedChatSession({ broadcaster_id: "b1" });

    expect(requests).toEqual([
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/chat/announcements?broadcaster_id=b1&moderator_id=m1",
        body: '{"message":"Hello","color":"purple","for_source_only":true}',
      },
      { method: "GET", url: "https://api.twitch.tv/helix/chat/badges?broadcaster_id=b1", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/chat/badges/global", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/chat/chatters?broadcaster_id=b1&moderator_id=m1&first=100&after=cursor",
        body: undefined,
      },
      { method: "GET", url: "https://api.twitch.tv/helix/chat/color?user_id=u1&user_id=u2", body: undefined },
      { method: "PUT", url: "https://api.twitch.tv/helix/chat/color?user_id=u1&color=blue", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/chat/emotes?broadcaster_id=b1", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/chat/emotes/global", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/chat/emotes/set?emote_set_id=s1&emote_set_id=s2",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/chat/emotes/user?user_id=u1&broadcaster_id=b1&after=cursor",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/chat/messages",
        body: '{"broadcaster_id":"b1","sender_id":"u1","message":"Hi","reply_parent_message_id":"m1","for_source_only":false,"pin":false}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/chat/pins?broadcaster_id=b1&moderator_id=m1",
        body: undefined,
      },
      {
        method: "PUT",
        url: "https://api.twitch.tv/helix/chat/pins?broadcaster_id=b1&moderator_id=m1&message_id=msg1&duration_seconds=300",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/chat/pins?broadcaster_id=b1&moderator_id=m1&message_id=msg1&duration_seconds=600",
        body: undefined,
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/chat/pins?broadcaster_id=b1&moderator_id=m1&message_id=msg1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/chat/settings?broadcaster_id=b1&moderator_id=m1",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/chat/settings?broadcaster_id=b1&moderator_id=m1",
        body: '{"follower_mode":true}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/chat/shoutouts?from_broadcaster_id=b1&to_broadcaster_id=b2&moderator_id=m1",
        body: undefined,
      },
      { method: "GET", url: "https://api.twitch.tv/helix/shared_chat/session?broadcaster_id=b1", body: undefined },
    ]);
  });
});

describe("Conduits endpoint", () => {
  it("builds requests for all Conduits endpoints", async () => {
    const { requests, conduits } = createTestClients();

    await conduits.getConduits();
    await conduits.createConduit({ shard_count: 2 });
    await conduits.updateConduit({ id: "c1", shard_count: 3 });
    await conduits.deleteConduit({ id: "c1" });
    await conduits.getConduitShards({ conduit_id: "c1", status: "enabled", after: "cursor" });
    await conduits.updateConduitShards({
      conduit_id: "c1",
      shards: [
        {
          id: "0",
          transport: { method: "webhook", callback: "https://example.com/hook", secret: "secret" },
        },
      ],
    });

    expect(requests).toEqual([
      { method: "GET", url: "https://api.twitch.tv/helix/eventsub/conduits", body: undefined },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/eventsub/conduits",
        body: '{"shard_count":2}',
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/eventsub/conduits",
        body: '{"id":"c1","shard_count":3}',
      },
      { method: "DELETE", url: "https://api.twitch.tv/helix/eventsub/conduits?id=c1", body: undefined },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/eventsub/conduits/shards?conduit_id=c1&status=enabled&after=cursor",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/eventsub/conduits/shards",
        body: '{"conduit_id":"c1","shards":[{"id":"0","transport":{"method":"webhook","callback":"https://example.com/hook","secret":"secret"}}]}',
      },
    ]);
  });
});

describe("Extensions endpoint", () => {
  it("builds requests for all Extensions endpoints", async () => {
    const { requests, extensions } = createTestClients();

    await extensions.getExtensionBitsProducts({ should_include_all: true });
    await extensions.updateExtensionBitsProduct({
      sku: "sku1",
      cost: { amount: 100, type: "bits" },
      display_name: "Product",
      in_development: false,
      expiration: "2027-01-01T00:00:00Z",
      is_broadcast: true,
    });
    await extensions.getExtensions({ extension_id: "e1", extension_version: "1.0.0" });
    await extensions.sendExtensionChatMessage({
      broadcaster_id: "b1",
      text: "Hello",
      extension_id: "e1",
      extension_version: "1.0.0",
    });
    await extensions.getExtensionConfigurationSegment({
      extension_id: "e1",
      segment: ["broadcaster", "global"],
      broadcaster_id: "b1",
    });
    await extensions.setExtensionConfigurationSegment({
      extension_id: "e1",
      segment: "global",
      content: "config",
      version: "1",
    });
    await extensions.getExtensionSecrets({ extension_id: "e1" });
    await extensions.createExtensionSecret({ extension_id: "e1", delay: 600 });
    await extensions.getExtensionLiveChannels({ extension_id: "e1", first: 10, after: "cursor" });
    await extensions.sendExtensionPubSubMessage({
      target: ["broadcast"],
      broadcaster_id: "b1",
      is_global_broadcast: false,
      message: "Hello",
    });
    await extensions.getReleasedExtensions({ extension_id: "e1", extension_version: "1.0.0" });
    await extensions.setExtensionRequiredConfiguration({
      broadcaster_id: "b1",
      extension_id: "e1",
      extension_version: "1.0.0",
      required_configuration: "config",
    });

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/bits/extensions?should_include_all=true",
        body: undefined,
      },
      {
        method: "PUT",
        url: "https://api.twitch.tv/helix/bits/extensions",
        body: '{"sku":"sku1","cost":{"amount":100,"type":"bits"},"display_name":"Product","in_development":false,"expiration":"2027-01-01T00:00:00Z","is_broadcast":true}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/extensions?extension_id=e1&extension_version=1.0.0",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/extensions/chat?broadcaster_id=b1",
        body: '{"text":"Hello","extension_id":"e1","extension_version":"1.0.0"}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/extensions/configurations?extension_id=e1&segment=broadcaster&segment=global&broadcaster_id=b1",
        body: undefined,
      },
      {
        method: "PUT",
        url: "https://api.twitch.tv/helix/extensions/configurations",
        body: '{"extension_id":"e1","segment":"global","content":"config","version":"1"}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/extensions/jwt/secrets?extension_id=e1",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/extensions/jwt/secrets?extension_id=e1&delay=600",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/extensions/live?extension_id=e1&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/extensions/pubsub",
        body: '{"target":["broadcast"],"broadcaster_id":"b1","is_global_broadcast":false,"message":"Hello"}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/extensions/released?extension_id=e1&extension_version=1.0.0",
        body: undefined,
      },
      {
        method: "PUT",
        url: "https://api.twitch.tv/helix/extensions/required_configuration?broadcaster_id=b1",
        body: '{"extension_id":"e1","extension_version":"1.0.0","required_configuration":"config"}',
      },
    ]);
  });
});

describe("Subscriptions endpoint", () => {
  it("builds requests for all Subscriptions endpoints", async () => {
    const { requests, subscriptions } = createTestClients();

    await subscriptions.getBroadcasterSubscriptions({
      broadcaster_id: "b1",
      user_id: ["u1", "u2"],
      first: 5,
    });
    await subscriptions.getBroadcasterSubscriptions({ broadcaster_id: "b1", after: "cursor" });
    await subscriptions.getBroadcasterSubscriptions({ broadcaster_id: "b1" });
    await subscriptions.checkUserSubscription({ broadcaster_id: "b1", user_id: "u1" });

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/subscriptions?broadcaster_id=b1&user_id=u1&user_id=u2&first=5",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/subscriptions?broadcaster_id=b1&after=cursor",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/subscriptions?broadcaster_id=b1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/subscriptions/user?broadcaster_id=b1&user_id=u1",
        body: undefined,
      },
    ]);
  });
});

describe("Teams endpoint", () => {
  it("builds requests for all Teams endpoints", async () => {
    const { requests, teams } = createTestClients();

    await teams.getTeams({ name: "team" });
    await teams.getTeams({ id: "t1" });
    await teams.getChannelTeams({ broadcaster_id: "b1" });

    expect(requests).toEqual([
      { method: "GET", url: "https://api.twitch.tv/helix/teams?name=team", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/teams?id=t1", body: undefined },
      { method: "GET", url: "https://api.twitch.tv/helix/teams/channel?broadcaster_id=b1", body: undefined },
    ]);
  });
});

describe("Videos endpoint", () => {
  it("builds requests for all Videos endpoints", async () => {
    const { requests, videos } = createTestClients();

    await videos.getVideos({ id: ["v1", "v2"] });
    await videos.getVideos({
      user_id: "u1",
      language: "en",
      period: "week",
      sort: "time",
      type: "archive",
      first: 10,
      after: "cursor",
    });
    await videos.deleteVideos({ id: ["v3", "v4"] });

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/videos?id=v1&id=v2",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/videos?user_id=u1&language=en&period=week&sort=time&type=archive&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/videos?id=v3&id=v4",
        body: undefined,
      },
    ]);
  });
});

describe("Guest Star endpoint", () => {
  it("builds requests for all Guest Star endpoints", async () => {
    const { requests, guestStar } = createTestClients();

    await guestStar.getChannelGuestStarSettings({ broadcaster_id: "b1", moderator_id: "m1" });
    await guestStar.updateChannelGuestStarSettings({
      broadcaster_id: "b1",
      slot_count: 2,
      regenerate_browser_sources: true,
    });
    await guestStar.getGuestStarInvites({ broadcaster_id: "b1", moderator_id: "m1", session_id: "s1" });
    await guestStar.sendGuestStarInvite({
      broadcaster_id: "b1",
      moderator_id: "m1",
      session_id: "s1",
      guest_id: "g1",
    });
    await guestStar.deleteGuestStarInvite({
      broadcaster_id: "b1",
      moderator_id: "m1",
      session_id: "s1",
      guest_id: "g1",
    });
    await guestStar.getGuestStarSession({ broadcaster_id: "b1", moderator_id: "m1" });
    await guestStar.createGuestStarSession({ broadcaster_id: "b1" });
    await guestStar.endGuestStarSession({ broadcaster_id: "b1", session_id: "s1" });
    await guestStar.assignGuestStarSlot({
      broadcaster_id: "b1",
      moderator_id: "m1",
      session_id: "s1",
      guest_id: "g1",
      slot_id: "1",
    });
    await guestStar.updateGuestStarSlot({
      broadcaster_id: "b1",
      moderator_id: "m1",
      session_id: "s1",
      source_slot_id: "1",
      destination_slot_id: "2",
    });
    await guestStar.deleteGuestStarSlot({
      broadcaster_id: "b1",
      moderator_id: "m1",
      session_id: "s1",
      guest_id: "g1",
      slot_id: "1",
      should_reinvite_guest: true,
    });
    await guestStar.updateGuestStarSlotSettings({
      broadcaster_id: "b1",
      moderator_id: "m1",
      session_id: "s1",
      slot_id: "1",
      is_audio_enabled: true,
    });

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=b1&moderator_id=m1",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/guest_star/channel_settings?broadcaster_id=b1",
        body: '{"slot_count":2,"regenerate_browser_sources":true}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=b1&moderator_id=m1&session_id=s1",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=b1&moderator_id=m1&session_id=s1&guest_id=g1",
        body: undefined,
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/guest_star/invites?broadcaster_id=b1&moderator_id=m1&session_id=s1&guest_id=g1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/guest_star/session?broadcaster_id=b1&moderator_id=m1",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/guest_star/session?broadcaster_id=b1",
        body: undefined,
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/guest_star/session?broadcaster_id=b1&session_id=s1",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=b1&moderator_id=m1&session_id=s1&guest_id=g1&slot_id=1",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=b1&moderator_id=m1&session_id=s1&source_slot_id=1&destination_slot_id=2",
        body: undefined,
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/guest_star/slot?broadcaster_id=b1&moderator_id=m1&session_id=s1&guest_id=g1&slot_id=1&should_reinvite_guest=true",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/guest_star/slot_settings?broadcaster_id=b1&moderator_id=m1&session_id=s1&slot_id=1&is_audio_enabled=true",
        body: undefined,
      },
    ]);
  });
});

describe("Moderation endpoint", () => {
  it("builds requests for all Moderation endpoints", async () => {
    const { requests, moderation } = createTestClients();

    await moderation.getVIPs({ broadcaster_id: "b1", user_id: ["u1", "u2"], first: 10, after: "cursor" });
    await moderation.addChannelVIP({ broadcaster_id: "b1", user_id: "u1" });
    await moderation.removeChannelVIP({ broadcaster_id: "b1", user_id: "u1" });
    await moderation.manageHeldAutoModMessages({ user_id: "m1", msg_id: "msg1", action: "ALLOW" });
    await moderation.getAutoModSettings({ broadcaster_id: "b1", moderator_id: "m1" });
    await moderation.updateAutoModSettings({ broadcaster_id: "b1", moderator_id: "m1", overall_level: 3 });
    await moderation.getBannedUsers({
      broadcaster_id: "b1",
      user_id: ["u1", "u2"],
      first: 10,
      after: "cursor",
    });
    await moderation.banUser({
      broadcaster_id: "b1",
      moderator_id: "m1",
      data: { user_id: "u1", duration: 300, reason: "spam" },
    });
    await moderation.unbanUser({ broadcaster_id: "b1", moderator_id: "m1", user_id: "u1" });
    await moderation.getBlockedTerms({ broadcaster_id: "b1", moderator_id: "m1", first: 10, after: "cursor" });
    await moderation.addBlockedTerm({ broadcaster_id: "b1", moderator_id: "m1", text: "spam" });
    await moderation.removeBlockedTerm({ broadcaster_id: "b1", moderator_id: "m1", id: "term1" });
    await moderation.getModeratedChannels({ user_id: "u1", first: 10, after: "cursor" });
    await moderation.deleteChatMessages({ broadcaster_id: "b1", moderator_id: "m1", message_id: "msg1" });
    await moderation.checkAutoModStatus({
      broadcaster_id: "b1",
      data: [{ msg_id: "msg1", msg_text: "Hello" }],
    });
    await moderation.getModerators({
      broadcaster_id: "b1",
      user_id: ["u1", "u2"],
      first: 10,
      after: "cursor",
    });
    await moderation.addChannelModerator({ broadcaster_id: "b1", user_id: "u1" });
    await moderation.removeChannelModerator({ broadcaster_id: "b1", user_id: "u1" });
    await moderation.getShieldModeStatus({ broadcaster_id: "b1", moderator_id: "m1" });
    await moderation.updateShieldModeStatus({ broadcaster_id: "b1", moderator_id: "m1", is_active: true });
    await moderation.addSuspiciousStatusToChatUser({
      broadcaster_id: "b1",
      moderator_id: "m1",
      user_id: "u1",
      status: "ACTIVE_MONITORING",
    });
    await moderation.removeSuspiciousStatusFromChatUser({
      broadcaster_id: "b1",
      moderator_id: "m1",
      user_id: "u1",
    });
    await moderation.getUnbanRequests({
      broadcaster_id: "b1",
      moderator_id: "m1",
      status: "pending",
      user_id: "u1",
      first: 10,
      after: "cursor",
    });
    await moderation.resolveUnbanRequest({
      broadcaster_id: "b1",
      moderator_id: "m1",
      unban_request_id: "req1",
      status: "approved",
      resolution_text: "Approved",
    });
    await moderation.warnChatUser({
      broadcaster_id: "b1",
      moderator_id: "m1",
      data: { user_id: "u1", reason: "Stop" },
    });

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/channels/vips?broadcaster_id=b1&user_id=u1&user_id=u2&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/channels/vips?broadcaster_id=b1&user_id=u1",
        body: undefined,
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/channels/vips?broadcaster_id=b1&user_id=u1",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/moderation/automod/message",
        body: '{"user_id":"m1","msg_id":"msg1","action":"ALLOW"}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/moderation/automod/settings?broadcaster_id=b1&moderator_id=m1",
        body: undefined,
      },
      {
        method: "PUT",
        url: "https://api.twitch.tv/helix/moderation/automod/settings?broadcaster_id=b1&moderator_id=m1",
        body: '{"overall_level":3}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/moderation/banned?broadcaster_id=b1&user_id=u1&user_id=u2&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/moderation/bans?broadcaster_id=b1&moderator_id=m1",
        body: '{"data":{"user_id":"u1","duration":300,"reason":"spam"}}',
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/moderation/bans?broadcaster_id=b1&moderator_id=m1&user_id=u1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/moderation/blocked_terms?broadcaster_id=b1&moderator_id=m1&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/moderation/blocked_terms?broadcaster_id=b1&moderator_id=m1",
        body: '{"text":"spam"}',
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/moderation/blocked_terms?broadcaster_id=b1&moderator_id=m1&id=term1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/moderation/channels?user_id=u1&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/moderation/chat?broadcaster_id=b1&moderator_id=m1&message_id=msg1",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/moderation/enforcements/status?broadcaster_id=b1",
        body: '{"data":[{"msg_id":"msg1","msg_text":"Hello"}]}',
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/moderation/moderators?broadcaster_id=b1&user_id=u1&user_id=u2&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/moderation/moderators?broadcaster_id=b1&user_id=u1",
        body: undefined,
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/moderation/moderators?broadcaster_id=b1&user_id=u1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/moderation/shield_mode?broadcaster_id=b1&moderator_id=m1",
        body: undefined,
      },
      {
        method: "PUT",
        url: "https://api.twitch.tv/helix/moderation/shield_mode?broadcaster_id=b1&moderator_id=m1",
        body: '{"is_active":true}',
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/moderation/suspicious_users?broadcaster_id=b1&moderator_id=m1",
        body: '{"user_id":"u1","status":"ACTIVE_MONITORING"}',
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/moderation/suspicious_users?broadcaster_id=b1&moderator_id=m1&user_id=u1",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/moderation/unban_requests?broadcaster_id=b1&moderator_id=m1&status=pending&user_id=u1&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/moderation/unban_requests?broadcaster_id=b1&moderator_id=m1&unban_request_id=req1&status=approved&resolution_text=Approved",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/moderation/warnings?broadcaster_id=b1&moderator_id=m1",
        body: '{"data":{"user_id":"u1","reason":"Stop"}}',
      },
    ]);
  });
});

describe("Schedule endpoint", () => {
  it("builds requests for all Schedule endpoints", async () => {
    const { requests, schedule } = createTestClients();

    await schedule.getChannelStreamSchedule({
      broadcaster_id: "b1",
      id: ["s1", "s2"],
      start_time: "2026-01-01T00:00:00Z",
      first: 10,
      after: "cursor",
    });
    await schedule.getChanneliCalendar({ broadcaster_id: "b1" });
    await schedule.createChannelStreamScheduleSegment({
      broadcaster_id: "b1",
      start_time: "2026-01-01T00:00:00Z",
      timezone: "America/New_York",
      duration: 60,
      is_recurring: false,
      category_id: "c1",
      title: "Stream",
    });
    await schedule.updateChannelStreamScheduleSegment({
      broadcaster_id: "b1",
      id: "s1",
      start_time: "2026-01-01T00:00:00Z",
      duration: 120,
      category_id: "c2",
      title: "Updated stream",
      is_canceled: false,
      timezone: "America/New_York",
    });
    await schedule.deleteChannelStreamScheduleSegment({ broadcaster_id: "b1", id: "s1" });
    await schedule.updateChannelStreamSchedule({
      broadcaster_id: "b1",
      is_vacation_enabled: true,
      vacation_start_time: "2026-01-01T00:00:00Z",
      vacation_end_time: "2026-01-07T00:00:00Z",
      timezone: "America/New_York",
    });

    expect(requests).toEqual([
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/schedule?broadcaster_id=b1&id=s1&id=s2&start_time=2026-01-01T00%3A00%3A00Z&first=10&after=cursor",
        body: undefined,
      },
      {
        method: "GET",
        url: "https://api.twitch.tv/helix/schedule/icalendar?broadcaster_id=b1",
        body: undefined,
      },
      {
        method: "POST",
        url: "https://api.twitch.tv/helix/schedule/segment?broadcaster_id=b1",
        body: '{"start_time":"2026-01-01T00:00:00Z","timezone":"America/New_York","duration":60,"is_recurring":false,"category_id":"c1","title":"Stream"}',
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/schedule/segment?broadcaster_id=b1&id=s1",
        body: '{"start_time":"2026-01-01T00:00:00Z","duration":120,"category_id":"c2","title":"Updated stream","is_canceled":false,"timezone":"America/New_York"}',
      },
      {
        method: "DELETE",
        url: "https://api.twitch.tv/helix/schedule/segment?broadcaster_id=b1&id=s1",
        body: undefined,
      },
      {
        method: "PATCH",
        url: "https://api.twitch.tv/helix/schedule/settings?broadcaster_id=b1&is_vacation_enabled=true&vacation_start_time=2026-01-01T00%3A00%3A00Z&vacation_end_time=2026-01-07T00%3A00%3A00Z&timezone=America%2FNew_York",
        body: undefined,
      },
    ]);
  });

  it("returns the iCalendar document as text", async () => {
    const calendar = "BEGIN:VCALENDAR\nVERSION:2.0\nEND:VCALENDAR";
    const base = new BaseClient({
      clientId: "cid",
      clientSecret: "csec",
      token: { access_token: "tok", expires_at: Date.now() + 60_000 },
      fetch: async () =>
        new Response(calendar, {
          status: 200,
          headers: { "Content-Type": "text/calendar; charset=utf-8" },
        }),
    });

    expect(await new Schedule(base).getChanneliCalendar({ broadcaster_id: "b1" })).toBe(calendar);
  });
});
