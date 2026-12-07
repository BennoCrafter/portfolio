# Portfolio

My personal site, [bennowo.de](https://www.bennowo.de)

```sh
npm start   # http://localhost:3002
npm test    # tests for the feedback endpoint
npm run sync-bob  # rebuild the demo at /apps/bob-dashboard/demo/ from ../bob-homeassistant-dashboard
```

The bob dashboard demo is that repo bundled into two files, `demo/index.html` and `demo/settings.html` (plus its icon font). `scripts/bob-demo-shim.js` is bundled in place of its server: settings, alarm and uploads live in the visitor's localStorage.

## App subdomains

Every app site in `public/apps/<app>/` is also `<app>.bennowo.de`: `stash.bennowo.de/` shows `/apps/stash/`,
old `bennowo.de/apps/<app>/…` addresses redirect there, and portfolio links on a subdomain (`/projects`,
`/feedback?app=…`) go back to www. The rule is `subdomains.js` (tests in `tests/subdomains.test.mjs`);
`middleware.ts` runs it on Vercel, `server.js` locally: open `http://stash.localhost:3002`. A new app needs its
folder name in `APPS`. On Vercel the project has the domain `*.bennowo.de` (DNS is Vercel's, so no records needed).

## Feedback

One endpoint, `api/feedback.js`, takes feedback for every app and posts it to Discord. It's shared by two sites:

| Form | App id |
|---|---|
| [bennowo.de/feedback?app=tuna](https://www.bennowo.de/feedback?app=tuna) | `tuna` |
| [bennowo.de/feedback?app=trackstar](https://www.bennowo.de/feedback?app=trackstar) | `trackstar` |
| [bennowo.de/feedback](https://www.bennowo.de/feedback) | `site` |
| [bennowo.de/feedback?app=librepony](https://www.bennowo.de/feedback?app=librepony) (unlisted) | `librepony` |
| [timetablemanager.app/feedback.html](https://timetablemanager.app/feedback.html) | `timetable` |

A form sends `{ app, type, message, lang }`. `type` is `bug`, `idea` or `other`, and `message` can be up to 2000 characters. Each message arrives in Discord as an embed. For apps with a GitHub repo, its footer also names the repo and the labels for the message type, e.g. `language: de · BennoCrafter/Timetable · bug, lang-de`. [feedback-desk](../feedback-desk) reads that footer to file the issue. Visitor text can never ping anyone.

### 1. Create a webhook per channel (Discord)

In your Discord server, open the channel → **Edit Channel → Integrations → Webhooks → New Webhook**, then **Copy Webhook URL**. Do this for every channel that should get feedback.

Or let a bot do steps 1 and 2: `npm run discord:new -- screenshot-studio --name "Screenshot Studio" --avatar public/apps/screenshot-studio/icon.png` creates `#screenshot-studio` with a webhook, writes `DISCORD_WEBHOOK_SCREENSHOT_STUDIO` to `.env` and pushes it to Vercel. It needs `DISCORD_BOT_TOKEN` and `DISCORD_BOT_GUILD_ID` in `.env` (setup in the script's header comment); `DISCORD_BOT_*` variables are never pushed to Vercel.

### 2. Add the webhook URLs (Vercel)

In the Vercel project for this repo, go to **Settings → Environment Variables** and add one variable per channel:

| Variable | Gets feedback for |
|---|---|
| `DISCORD_WEBHOOK_TUNA` | Tuna |
| `DISCORD_WEBHOOK_TRACKSTAR` | TrackStar |
| `DISCORD_WEBHOOK_TIMETABLE` | Timetable Manager |
| `DISCORD_WEBHOOK_SITE` | bennowo.de |
| `DISCORD_WEBHOOK_LIBREPONY` | LibrePony |
| `DISCORD_WEBHOOK_URL` | every app that has no variable of its own (fallback) |

Use the same URL in several variables to put apps in one channel, or set only `DISCORD_WEBHOOK_URL` to send everything to one place. Or keep them in `.env` (see "Try it locally") and run `npm run env:push`: it copies every variable in `.env` to the linked Vercel project for production and preview, replacing old values (the Vercel CLI asks you to log in the first time). Redeploy after changing variables. With none set, the endpoint answers 503 and the forms show "try again".

### 3. Configure apps (`api/_feedback-config.js`)

Everything that isn't secret lives in this file. The underscore keeps Vercel from serving it as an endpoint.

```js
apps: {
    tuna: {
        name: "Tuna",                // shown in the Discord embed
        color: 0xff9f43,              // embed stripe
        channel: "TUNA",             // → env DISCORD_WEBHOOK_TUNA
        github: {                     // leave out for no repo in the footer
            repo: "BennoCrafter/Tuna",
            labels: { bug: ["bug"], idea: ["enhancement"], other: [] },
            extraLabels: [],          // added to every issue, e.g. ["external-feedback-issue"]
            langLabels: [],           // languages with a lang-xx label in the repo, e.g. ["en", "de"]
        },
    },
}
```

Labels must already exist in the repo.

- **Add an app:** add an entry under `apps`. Then link its form with `?app=<id>`, and add its icon, name and color to the `APPS` list in `public/feedback.html` (and `public/imprint.html`).
- **Move an app to another channel:** change its `channel` and set the matching `DISCORD_WEBHOOK_<CHANNEL>` variable.
- **Let another website use the endpoint:** add its origin to `allowedOrigins`, e.g. `"https://example.com"`. Browsers on any other site are refused. Those sites must post to `https://www.bennowo.de/api/feedback`, because the bare domain redirects and a redirect breaks cross-site requests.

### Try it locally

Put the webhook variables from step 2 into a `.env` file in the project root (git-ignored); `npm start` loads it:

```sh
DISCORD_WEBHOOK_TUNA=https://discord.com/api/webhooks/…
DISCORD_WEBHOOK_TIMETABLE=https://discord.com/api/webhooks/…
```

Then send something from http://localhost:3002/feedback?app=tuna. Other sites' dev servers can post here too: the Timetable site's form posts to `localhost:3002` when it runs on `localhost` or is opened as a file. Outside production, the endpoint accepts pages from `http://localhost:*`, `http://127.0.0.1:*` and file pages; the production deployment (`VERCEL_ENV=production`) refuses them. Tests stub Discord, so `npm test` needs no webhook.
