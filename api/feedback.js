// Forwards a message from a feedback form to the app's Discord channel, where feedback-desk turns
// it into a GitHub issue. Shared by bennowo.de and timetablemanager.app; runs as a Vercel
// function and, mounted in server.js, locally. Configure in api/_feedback-config.js (see README.md).
const { apps, allowedOrigins } = require("./_feedback-config");

const TYPES = { bug: "Bug", idea: "Idea", other: "Other" };
const LANGS = ["en", "de", "fr", "es", "it", "zh"];
const MAX_LENGTH = 2000;

/** "language: de · BennoCrafter/Tuna · bug, lang-de": feedback-desk reads the repo and labels for new issues from here. */
function footer(app, type, lang) {
    const parts = [`language: ${LANGS.includes(lang) ? lang : "unknown"}`];
    if (app.github) {
        const { repo, labels, extraLabels = [], langLabels = [] } = app.github;
        parts.push(repo);
        const all = [...labels[type], ...extraLabels, ...(langLabels.includes(lang) ? [`lang-${lang}`] : [])];
        if (all.length) parts.push(all.join(", "));
    }
    return parts.join(" · ");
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

    const payload = {
        // Visitors' text must never ping @everyone, roles or users.
        allowed_mentions: { parse: [] },
        embeds: [
            {
                title: `${TYPES[type]} · ${app.name}`,
                description: text,
                color: app.color,
                footer: { text: footer(app, type, lang) },
                timestamp: new Date().toISOString(),
            },
        ],
    };
    const sent = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    }).catch(() => null);
    res.status(sent?.ok ? 204 : 502).end();
}

module.exports = handler;
