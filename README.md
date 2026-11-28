# Portfolio

My personal site, [bennowo.de](https://www.bennowo.de)

```sh
npm start   # http://localhost:3002
npm test    # tests for the feedback endpoint
```

## Feedback

One endpoint, `api/feedback.js`, takes feedback for every app and posts it to Discord. It's shared by two sites:

| Form | App id |
|---|---|
| [bennowo.de/feedback?app=tuner](https://www.bennowo.de/feedback?app=tuner) | `tuner` |
| [bennowo.de/feedback?app=trackstar](https://www.bennowo.de/feedback?app=trackstar) | `trackstar` |
| [bennowo.de/feedback](https://www.bennowo.de/feedback) | `site` |
| [timetablemanager.app/feedback.html](https://timetablemanager.app/feedback.html) | `timetable` |

A form sends `{ app, type, message, lang }`. `type` is `bug`, `idea` or `other`, and `message` can be up to 2000 characters. Each message arrives in Discord as an embed. For apps with a GitHub repo it has two extras: the embed title links to a prefilled "new issue" form, and a **Create GitHub issue** button below it does the same with a shorter excerpt. Discord caps button links at 512 characters. Nothing is filed until you click and submit on GitHub. Visitor text can never ping anyone.

### 1. Create a webhook per channel (Discord)

In your Discord server, open the channel → **Edit Channel → Integrations → Webhooks → New Webhook**, then **Copy Webhook URL**. Do this for every channel that should get feedback.

### 2. Add the webhook URLs (Vercel)

In the Vercel project for this repo, go to **Settings → Environment Variables** and add one variable per channel:

| Variable | Gets feedback for |
|---|---|
| `DISCORD_WEBHOOK_TUNER` | Tuner |
| `DISCORD_WEBHOOK_TRACKSTAR` | TrackStar |
| `DISCORD_WEBHOOK_TIMETABLE` | Timetable Manager |
| `DISCORD_WEBHOOK_SITE` | bennowo.de |
| `DISCORD_WEBHOOK_URL` | every app that has no variable of its own (fallback) |

Use the same URL in several variables to put apps in one channel, or set only `DISCORD_WEBHOOK_URL` to send everything to one place. Or keep them in `.env` (see "Try it locally") and run `npm run env:push`: it copies every variable in `.env` to the linked Vercel project for production and preview, replacing old values (the Vercel CLI asks you to log in the first time). Redeploy after changing variables. With none set, the endpoint answers 503 and the forms show "try again".

### 3. Configure apps (`api/_feedback-config.js`)

Everything that isn't secret lives in this file. The underscore keeps Vercel from serving it as an endpoint.

```js
apps: {
    tuner: {
        name: "Tuner",                // shown in the Discord embed and the issue footer
        color: 0xff9f43,              // embed stripe
        channel: "TUNER",             // → env DISCORD_WEBHOOK_TUNER
        github: {                     // leave out for no "Create GitHub issue" link
            repo: "BennoCrafter/GuitarTuner",
            labels: { bug: ["bug"], idea: ["enhancement"], other: [] },
            extraLabels: [],          // added to every issue, e.g. ["external-feedback-issue"]
            langLabels: [],           // languages with a lang-xx label in the repo, e.g. ["en", "de"]
        },
    },
}
```

Labels must already exist in the repo; GitHub skips unknown ones when it prefills.

- **Add an app:** add an entry under `apps`. Then link its form with `?app=<id>`, and add its icon, name and color to the `APPS` list in `public/feedback.html` (and `public/imprint.html`).
- **Move an app to another channel:** change its `channel` and set the matching `DISCORD_WEBHOOK_<CHANNEL>` variable.
- **Let another website use the endpoint:** add its origin to `allowedOrigins`, e.g. `"https://example.com"`. Browsers on any other site are refused. Those sites must post to `https://www.bennowo.de/api/feedback`, because the bare domain redirects and a redirect breaks cross-site requests.

### Try it locally

Put the webhook variables from step 2 into a `.env` file in the project root (git-ignored); `npm start` loads it:

```sh
DISCORD_WEBHOOK_TUNER=https://discord.com/api/webhooks/…
DISCORD_WEBHOOK_TIMETABLE=https://discord.com/api/webhooks/…
```

Then send something from http://localhost:3002/feedback?app=tuner. Other sites' dev servers can post here too: the Timetable site's form posts to `localhost:3002` when it runs on `localhost` or is opened as a file. Outside production, the endpoint accepts pages from `http://localhost:*`, `http://127.0.0.1:*` and file pages; the production deployment (`VERCEL_ENV=production`) refuses them. Tests stub Discord, so `npm test` needs no webhook.
