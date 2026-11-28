// Run: npm test
const { test, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/feedback");
const { apps } = require("../api/_feedback-config");

function call({ method = "POST", body, origin } = {}) {
    const res = {
        statusCode: undefined,
        headers: {},
        status(code) { this.statusCode = code; return this; },
        json(data) { this.body = data; return this; },
        end() { return this; },
        setHeader(name, value) { this.headers[name] = value; },
    };
    return handler({ method, body, headers: origin ? { origin } : {} }, res).then(() => res);
}

let sent;
beforeEach(() => {
    sent = [];
    globalThis.fetch = async (url, init) => {
        sent.push({ url, body: JSON.parse(init.body) });
        return { ok: true };
    };
    for (const key of Object.keys(process.env)) if (key.startsWith("DISCORD_WEBHOOK")) delete process.env[key];
    process.env.DISCORD_WEBHOOK_URL = "https://discord.test/fallback";
});

test("rejects other methods and bad input without calling Discord", async () => {
    assert.equal((await call({ method: "GET" })).statusCode, 405);
    assert.equal((await call({ body: { app: "nope", type: "bug", message: "x" } })).statusCode, 400);
    assert.equal((await call({ body: { app: "tuner", type: "nope", message: "x" } })).statusCode, 400);
    assert.equal((await call({ body: { app: "tuner", type: "bug", message: "   " } })).statusCode, 400);
    assert.equal((await call({ body: { app: "tuner", type: "bug", message: "x".repeat(2001) } })).statusCode, 400);
    assert.equal((await call({ body: { app: "toString", type: "bug", message: "x" } })).statusCode, 400);
    assert.equal(sent.length, 0);
});

test("honeypot pretends success and sends nothing", async () => {
    assert.equal((await call({ body: { app: "tuner", type: "bug", message: "hi", website: "x" } })).statusCode, 204);
    assert.equal(sent.length, 0);
});

test("routes to the app's channel webhook, else the fallback", async () => {
    process.env.DISCORD_WEBHOOK_TUNER = "https://discord.test/tuner";
    await call({ body: { app: "tuner", type: "bug", message: "hi" } });
    await call({ body: { app: "trackstar", type: "bug", message: "hi" } });
    assert.equal(sent[0].url, "https://discord.test/tuner?with_components=true");
    assert.equal(sent[1].url, "https://discord.test/fallback?with_components=true");
});

test("503 when no webhook is configured", async () => {
    delete process.env.DISCORD_WEBHOOK_URL;
    assert.equal((await call({ body: { app: "tuner", type: "bug", message: "hi" } })).statusCode, 503);
});

test("never lets visitor text ping anyone", async () => {
    await call({ body: { app: "tuner", type: "idea", message: "@everyone hi", lang: "de" } });
    assert.deepEqual(sent[0].body.allowed_mentions, { parse: [] });
});

test("apps with a repo get a title link and a button to a prefilled issue", async () => {
    await call({ body: { app: "timetable", type: "bug", message: "Widget crashes when I add an exam", lang: "de" } });
    const { embeds, components } = sent[0].body;
    const title = new URL(embeds[0].url);
    assert.equal(title.origin + title.pathname, "https://github.com/BennoCrafter/Timetable/issues/new");
    assert.equal(title.searchParams.get("title"), "[Bug] Widget crashes when I add an exam");
    assert.equal(title.searchParams.get("labels"), "bug,external-feedback-issue,lang-de");
    assert.match(title.searchParams.get("body"), /^Widget crashes when I add an exam\n\n— Sent with the Timetable Manager/);
    const button = components[0].components[0];
    assert.equal(button.style, 5);
    assert.ok(button.url.length <= 512);
});

test("apps without a repo get no issue link", async () => {
    await call({ body: { app: "site", type: "other", message: "hi" } });
    assert.equal(sent[0].body.embeds[0].url, undefined);
    assert.equal(sent[0].body.components, undefined);
});

test("long messages are shortened to fit Discord's URL limits", () => {
    const long = "Ünïcödé test with umlauts ".repeat(80).slice(0, 2000);
    for (const max of [512, 2000]) {
        const url = handler.issueUrl(apps.tuner, "idea", long, "de", max);
        assert.ok(url.length <= max, `${url.length} > ${max}`);
        assert.match(new URL(url).searchParams.get("body"), /full message is in Discord/);
    }
    assert.equal(new URL(handler.issueUrl(apps.tuner, "idea", "short", "en", 512)).searchParams.get("labels"), "enhancement");
});

test("CORS: answers preflight for allowed sites, refuses others", async () => {
    const ok = await call({ method: "OPTIONS", origin: "https://timetablemanager.app" });
    assert.equal(ok.statusCode, 204);
    assert.equal(ok.headers["Access-Control-Allow-Origin"], "https://timetablemanager.app");
    assert.equal((await call({ origin: "https://evil.example", body: { app: "tuner", type: "bug", message: "x" } })).statusCode, 403);
    assert.equal((await call({ origin: "https://www.bennowo.de", body: { app: "tuner", type: "bug", message: "x" } })).statusCode, 204);
    assert.equal(sent.length, 1);
});

test("CORS: local dev pages are answered outside production only", async () => {
    for (const origin of ["http://localhost:8000", "http://127.0.0.1:5500", "null"]) {
        const res = await call({ method: "OPTIONS", origin });
        assert.equal(res.statusCode, 204, origin);
        assert.equal(res.headers["Access-Control-Allow-Origin"], origin);
    }
    process.env.VERCEL_ENV = "production";
    try {
        assert.equal((await call({ method: "OPTIONS", origin: "http://localhost:8000" })).statusCode, 403);
        assert.equal((await call({ method: "OPTIONS", origin: "https://timetablemanager.app" })).statusCode, 204);
    } finally {
        delete process.env.VERCEL_ENV;
    }
});
