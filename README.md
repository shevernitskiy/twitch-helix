# 📡 twitch-helix

[![npm](https://img.shields.io/npm/v/@shevernitskiy/twitch-helix?logo=npm&style=flat&labelColor=000)](https://www.npmjs.com/package/@shevernitskiy/twitch-helix)
[![JSR](https://jsr.io/badges/@shevernitskiy/twitch-helix)](https://jsr.io/@shevernitskiy/twitch-helix)
![bun](https://img.shields.io/badge/bun-1.4.5-black?style=flat&logo=bun&logoColor=white)
![dependencies](https://img.shields.io/badge/dependencies-0-green?style=flat&labelColor=000)
![types](https://img.shields.io/badge/types-TypeScript-blue?style=flat&labelColor=000)
[![license](https://img.shields.io/github/license/shevernitskiy/twitch-helix?style=flat&labelColor=000)](https://github.com/shevernitskiy/twitch-helix/blob/main/LICENSE)

A zero-dependency, fully typed Twitch Helix REST API client.

`twitch-helix` exposes Twitch's REST resources as typed namespaces and handles OAuth token acquisition and refresh. Request
parameters, conditional parameter combinations, response fields, and nested response objects are represented directly in
TypeScript.

The runtime has no dependencies and no Node-specific APIs, so it works in browsers, Web Workers, Bun, and Deno. The JSR package
ships TypeScript source as-is; the npm package ships compiled ESM with type declarations (Node.js 22+).

- 147 typed endpoint methods across 29 resource namespaces;
- Inline request and response types with documented fields;
- Automatic app and user access token acquisition and refresh;
- Concurrent refresh deduplication and one automatic `401` retry;
- Custom `fetch`, Helix base URL, and OAuth base URL support;
- Typed EventSub subscription builders;
- Support for both JSON and `text/*` responses, including Schedule iCalendar.

> [!NOTE]
> This is an unofficial client for Twitch's public Helix API. Twitch may change the API without notice.

---

## 📦 Installation

### npm

```bash
npm install @shevernitskiy/twitch-helix
```

### JSR

```bash
bunx jsr add @shevernitskiy/twitch-helix
deno add jsr:@shevernitskiy/twitch-helix
```

```ts
import { Helix } from "@shevernitskiy/twitch-helix";
```

The JSR package is published as TypeScript source, without a build step. The npm package is compiled to ESM with `.d.ts`
declarations.

---

## 🚀 Quick start

With a client secret, the client obtains an app access token automatically before the first request:

```ts
import { Helix } from "@shevernitskiy/twitch-helix";

const twitch = new Helix({
  clientId: process.env.TWITCH_CLIENT_ID!,
  clientSecret: process.env.TWITCH_CLIENT_SECRET!,
});

const { data } = await twitch.users.getUsers({ login: "twitchdev" });

console.log(data[0]?.display_name);
```

All endpoint namespaces are available directly on the `Helix` instance:

```ts
const users = await twitch.users.getUsers({ id: "123456" });
const streams = await twitch.streams.getStreams({ type: "live", first: 10 });
const games = await twitch.games.getTopGames({ first: 10 });
```

---

## 🔐 Authentication

### App access token

Pass `clientId` and `clientSecret`. The client requests an app access token with the `client_credentials` OAuth grant and
reuses it until it expires.

```ts
const twitch = new Helix({
  clientId: process.env.TWITCH_CLIENT_ID!,
  clientSecret: process.env.TWITCH_CLIENT_SECRET!,
});
```

### User access token

Pass a user token to use user-authorized endpoints. When the token contains a `refresh_token`, the client refreshes it
before expiration and retries one failed request after a `401` response.

```ts
const twitch = new Helix({
  clientId: process.env.TWITCH_CLIENT_ID!,
  clientSecret: process.env.TWITCH_CLIENT_SECRET!,
  token: {
    access_token: process.env.TWITCH_ACCESS_TOKEN!,
    refresh_token: process.env.TWITCH_REFRESH_TOKEN!,
    scope: ["user:read:email", "moderator:manage:chat_messages"],
  },
  onTokenRefresh: async (token) => {
    await saveToken(token);
  },
});
```

`onTokenRefresh` receives the same token object that was passed to the constructor. Its `access_token`, `refresh_token`,
`expires_in`, and `expires_at` fields are updated in place after a refresh.

### Static token

A token without a refresh flow can be used without a client secret:

```ts
const twitch = new Helix({
  clientId: process.env.TWITCH_CLIENT_ID!,
  token: { access_token: process.env.TWITCH_ACCESS_TOKEN! },
});
```

The optional `expires_at` field is a Unix timestamp in milliseconds managed by the library. Twitch does not return this
field in its OAuth responses.

### Constructor options

| Option           | Type                                  | Description                                                               |
| ---------------- | ------------------------------------- | ------------------------------------------------------------------------- |
| `clientId`       | `string`                              | Twitch application Client ID. Required.                                   |
| `clientSecret`   | `string`                              | Client Secret used for automatic app-token acquisition and token refresh. |
| `token`          | `AppToken \| UserToken`               | Initial app or user access token.                                         |
| `onTokenRefresh` | `(token) => void \| Promise<void>`    | Called after every token acquisition or refresh.                          |
| `onError`        | `(error) => void`                     | Called before an authentication or API error is rethrown.                 |
| `baseUrl`        | `string`                              | Helix API base URL. Defaults to `https://api.twitch.tv/helix`.            |
| `authBaseUrl`    | `string`                              | OAuth base URL. Defaults to `https://id.twitch.tv/oauth2`.                |
| `fetch`          | `(input, init?) => Promise<Response>` | Custom Fetch API implementation. Defaults to `globalThis.fetch`.          |

---

## 🧩 API namespaces

| Namespace       | Methods | Area                                           |
| --------------- | ------: | ---------------------------------------------- |
| `ads`           |       3 | Commercials and ad schedules                   |
| `analytics`     |       2 | Extension and game analytics                   |
| `bits`          |       4 | Bits leaderboard, Cheermotes, and transactions |
| `channelPoints` |       6 | Custom rewards and redemptions                 |
| `charity`       |       2 | Charity campaigns and donations                |
| `chat`          |      19 | Messages, emotes, badges, settings, and pins   |
| `channels`      |       5 | Channel information, editors, and followers    |
| `clips`         |       4 | Clips and clip downloads                       |
| `ccls`          |       1 | Content classification labels                  |
| `conduits`      |       6 | EventSub conduits and shards                   |
| `entitlements`  |       2 | Drops entitlements                             |
| `eventsub`      |       3 | EventSub subscriptions                         |
| `extensions`    |      12 | Extensions, configuration, JWT, and PubSub     |
| `games`         |       2 | Games and categories                           |
| `goals`         |       1 | Creator goals                                  |
| `guestStar`     |      12 | Guest Star sessions, slots, and invites        |
| `hypeTrain`     |       1 | Hype Train status                              |
| `moderation`    |      25 | Moderators, bans, warnings, and AutoMod        |
| `polls`         |       3 | Polls                                          |
| `predictions`   |       3 | Predictions                                    |
| `raids`         |       2 | Raids                                          |
| `schedule`      |       6 | Stream schedule and iCalendar                  |
| `search`        |       2 | Channel and category search                    |
| `streams`       |       5 | Streams, markers, and stream keys              |
| `subscriptions` |       2 | Channel subscriptions                          |
| `teams`         |       2 | Teams                                          |
| `users`         |       9 | Users, blocks, and extensions                  |
| `videos`        |       2 | Videos                                         |
| `whispers`      |       1 | Whispers                                       |

Each namespace exposes methods that mirror the corresponding section of the
[Twitch Helix API reference](https://dev.twitch.tv/docs/api/reference/).

---

## 💬 Examples

### Send a chat message

```ts
const result = await twitch.chat.sendChatMessage({
  broadcaster_id: "123456",
  sender_id: "654321",
  message: "Hello from twitch-helix!",
});

if (!result.data[0]?.is_sent) {
  console.error(result.data[0]?.drop_reason?.message);
}
```

### Stream pagination

```ts
let cursor: string | undefined;

do {
  const page = await twitch.streams.getStreams({
    type: "live",
    first: 100,
    after: cursor,
  });

  for (const stream of page.data) {
    console.log(stream.user_name, stream.viewer_count);
  }

  cursor = page.pagination.cursor;
} while (cursor);
```

### Create an EventSub subscription

```ts
await twitch.eventsub.createSubscription.websocket("session-id", "stream.online", "123456");
```

### Get a schedule as iCalendar

```ts
const calendar = await twitch.schedule.getChanneliCalendar({
  broadcaster_id: "123456",
});

console.log(calendar);
```

---

## ⚠️ Errors

Twitch API responses with a non-2xx status are exposed as `ApiError`:

```ts
import { ApiError, Helix } from "@shevernitskiy/twitch-helix";

try {
  await twitch.users.getUsers({ id: "123456" });
} catch (error) {
  if (error instanceof ApiError) {
    console.error(error.status, error.endpoint, error.body);
  }
}
```

OAuth acquisition, refresh, and validation failures are exposed as `AuthError`. The optional `onError` callback is invoked
before either error is rethrown.

---

## 🧪 Tests

```bash
bun test
bun run typecheck
bun run format
```

Tests use a mocked Fetch API and never connect to Twitch. They cover token acquisition and refresh, request construction for
all endpoint methods, pagination parameters, conditional request types, error handling, and text responses.

---

## ⚠️ Limitations

- **Twitch scopes and permissions are managed by the application.** The client does not request scopes or verify that a
  token has the scope required by an endpoint.
- **Rate limits are not retried automatically.** The client retries one request after refreshing a token on `401`, but does
  not implement general `429` backoff.
- **Twitch may change the API without notice.** Endpoint contracts are kept aligned with the current public API reference.
- **The legacy Tags API is not included.** It has been removed by Twitch; current `tags` fields on channels and streams are
  still supported.

---

## 🔗 Links

- [GitHub repository](https://github.com/shevernitskiy/twitch-helix)
- [npm package](https://www.npmjs.com/package/@shevernitskiy/twitch-helix)
- [JSR package](https://jsr.io/@shevernitskiy/twitch-helix)
- [Twitch Helix API reference](https://dev.twitch.tv/docs/api/reference/)
- [Twitch authentication documentation](https://dev.twitch.tv/docs/authentication/)
- [Client source](./src/helix.ts)

---

## 📄 License

MIT — see the [LICENSE](./LICENSE) file.
