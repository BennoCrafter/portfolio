// Run: npm test
const { test, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/feedback");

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
    assert.equal((await call({ body: { app: "tuna", type: "nope", message: "x" } })).statusCode, 400);
    assert.equal((await call({ body: { app: "tuna", type: "bug", message: "   " } })).statusCode, 400);
    assert.equal((await call({ body: { app: "tuna", type: "bug", message: "x".repeat(2001) } })).statusCode, 400);
    assert.equal((await call({ body: { app: "toString", type: "bug", message: "x" } })).statusCode, 400);
    assert.equal(sent.length, 0);
});

test("honeypot pretends success and sends nothing", async () => {
    assert.equal((await call({ body: { app: "tuna", type: "bug", message: "hi", website: "x" } })).statusCode, 204);
    assert.equal(sent.length, 0);
});

test("routes to the app's channel webhook, else the fallback", async () => {
    process.env.DISCORD_WEBHOOK_TUNA = "https://discord.test/tuna";
    await call({ body: { app: "tuna", type: "bug", message: "hi" } });
    await call({ body: { app: "trackstar", type: "bug", message: "hi" } });
    assert.equal(sent[0].url, "https://discord.test/tuna");
    assert.equal(sent[1].url, "https://discord.test/fallback");
});

test("503 when no webhook is configured", async () => {
    delete process.env.DISCORD_WEBHOOK_URL;
    assert.equal((await call({ body: { app: "tuna", type: "bug", message: "hi" } })).statusCode, 503);
});

test("never lets visitor text ping anyone", async () => {
    await call({ body: { app: "tuna", type: "idea", message: "@everyone hi", lang: "de" } });
    assert.deepEqual(sent[0].body.allowed_mentions, { parse: [] });
});

test("the footer names the repo and labels for apps with a repo", async () => {
    await call({ body: { app: "timetable", type: "bug", message: "Widget crashes", lang: "de" } });
    await call({ body: { app: "tuna", type: "other", message: "hi", lang: "xx" } });
    await call({ body: { app: "site", type: "other", message: "hi" } });
    assert.equal(sent[0].body.embeds[0].footer.text, "language: de · BennoCrafter/Timetable · bug, external-feedback-issue, lang-de");
    assert.equal(sent[1].body.embeds[0].footer.text, "language: unknown · BennoCrafter/Tuna");
    assert.equal(sent[2].body.embeds[0].footer.text, "language: unknown");
    assert.ok(sent.every((m) => !m.body.components && !m.body.embeds[0].url));
});

test("CORS: answers preflight for allowed sites, refuses others", async () => {
    const ok = await call({ method: "OPTIONS", origin: "https://timetablemanager.app" });
    assert.equal(ok.statusCode, 204);
    assert.equal(ok.headers["Access-Control-Allow-Origin"], "https://timetablemanager.app");
    assert.equal((await call({ origin: "https://evil.example", body: { app: "tuna", type: "bug", message: "x" } })).statusCode, 403);
    assert.equal((await call({ origin: "https://www.bennowo.de", body: { app: "tuna", type: "bug", message: "x" } })).statusCode, 204);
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
