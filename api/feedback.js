// Forwards a message from a feedback form to the app's Discord channel, with an optional
// "Create GitHub issue" link. Shared by bennowo.de and timetablemanager.app; runs as a Vercel
// function and, mounted in server.js, locally. Configure in api/_feedback-config.js (see README.md).
const { apps, allowedOrigins } = require("./_feedback-config");

const TYPES = { bug: "Bug", idea: "Idea", other: "Other" };
const LANGS = ["en", "de", "fr", "es", "it", "zh"];
const MAX_LENGTH = 2000;
// Discord's limits for a link button and for an embed's title link.
const BUTTON_URL_MAX = 512;
const TITLE_URL_MAX = 2000;

/** A prefilled "new issue" URL for the app's repo, shortening the body until it fits `maxLength`. */
function issueUrl(app, type, text, lang, maxLength) {
    const { repo, labels, extraLabels = [], langLabels = [] } = app.github;
    const oneLine = text.replace(/\s+/g, " ");
    const title = `[${TYPES[type]}] ${oneLine.length > 60 ? `${oneLine.slice(0, 60).replace(/\s\S*$/, "")}…` : oneLine}`;
    const allLabels = [...labels[type], ...extraLabels, ...(langLabels.includes(lang) ? [`lang-${lang}`] : [])];
    const footer = `\n\n— Sent with the ${app.name} feedback form (language: ${lang})`;
    const build = (body) => {
        const params = new URLSearchParams({ title, body });
        if (allLabels.length) params.set("labels", allLabels.join(","));
        return `https://github.com/${repo}/issues/new?${params}`;
    };

    let url = build(text + footer);
    if (url.length <= maxLength) return url;
    // Longest prefix of the message that still fits, found by halving.
    const cut = "…\n\n(Shortened, the full message is in Discord.)";
    let low = 0;
    let high = text.length;
    while (low < high) {
        const mid = Math.ceil((low + high) / 2);
        if (build(text.slice(0, mid) + cut).length <= maxLength) low = mid;
        else high = mid - 1;
    }
    return build(text.slice(0, low) + cut);
}

const OWN_ORIGIN = /^https:\/\/(www\.)?bennowo\.de$/;
// Local dev servers on any port, and pages opened as files (origin "null"); never in production.
const DEV_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$|^null$/;

/** Sets CORS headers for allowed origins; returns false for a browser request from anywhere else. */
function cors(req, res) {
    const origin = req.headers?.origin;
    if (!origin || OWN_ORIGIN.test(origin)) return true;
    const dev = process.env.VERCEL_ENV !== "production" && DEV_ORIGIN.test(origin);
    if (!allowedOrigins.includes(origin) && !dev) return false;
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Vary", "Origin");
    return true;
}

async function handler(req, res) {
    if (!cors(req, res)) return res.status(403).end();
    if (req.method === "OPTIONS") return res.status(204).end();
    if (req.method !== "POST") return res.status(405).end();

    const { app: appId, type, message, lang, website } = req.body || {};
    // Honeypot: people never see the "website" field, bots fill it. Pretend it worked.
    if (website) return res.status(204).end();

    const app = Object.hasOwn(apps, appId) ? apps[appId] : null;
    const text = typeof message === "string" ? message.trim() : "";
    if (!app || !Object.hasOwn(TYPES, type) || !text || text.length > MAX_LENGTH) {
        return res.status(400).json({ error: "invalid" });
    }
    const webhook = process.env[`DISCORD_WEBHOOK_${app.channel}`] || process.env.DISCORD_WEBHOOK_URL;
    if (!webhook) return res.status(503).json({ error: "not configured" });

    const language = LANGS.includes(lang) ? lang : "en";
    const payload = {
        // Visitors' text must never ping @everyone, roles or users.
        allowed_mentions: { parse: [] },
        embeds: [
            {
                title: `${TYPES[type]} · ${app.name}`,
                description: text,
                color: app.color,
                footer: { text: `language: ${LANGS.includes(lang) ? lang : "unknown"}` },
                timestamp: new Date().toISOString(),
            },
        ],
    };
    if (app.github) {
        payload.embeds[0].url = issueUrl(app, type, text, language, TITLE_URL_MAX);
        payload.components = [
            { type: 1, components: [{ type: 2, style: 5, label: "Create GitHub issue", url: issueUrl(app, type, text, language, BUTTON_URL_MAX) }] },
        ];
    }

    // with_components: plain (non-bot) webhooks drop link buttons without it.
    const sent = await fetch(`${webhook}${webhook.includes("?") ? "&" : "?"}with_components=true`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }).catch(() => null);
    res.status(sent?.ok ? 204 : 502).end();
}

module.exports = handler;
module.exports.issueUrl = issueUrl;
