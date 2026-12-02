import { test } from "node:test";
import assert from "node:assert/strict";
import { route } from "../subdomains.mjs";

test("an app subdomain shows its folder", () => {
    assert.deepEqual(route("stash.bennowo.de", "/"), { rewrite: "/apps/stash/" });
    assert.deepEqual(route("tuna.bennowo.de", "/privacy"), { rewrite: "/apps/tuna/privacy" });
    assert.deepEqual(route("bob-dashboard.bennowo.de", "/demo/"), { rewrite: "/apps/bob-dashboard/demo/" });
});

test("shared files and app assets are served as they are", () => {
    for (const path of ["/css/app-bar.css", "/scripts/app-bar.js", "/apps/tuna/fonts/nunito-latin.woff2", "/apps/stash/shot.webp", "/sw.js"]) {
        assert.equal(route("stash.bennowo.de", path), null, path);
    }
});

test("portfolio links on a subdomain go to the portfolio, telling it which app", () => {
    assert.deepEqual(route("stash.bennowo.de", "/projects"), { redirect: "https://www.bennowo.de/projects" });
    assert.deepEqual(route("tuna.bennowo.de", "/feedback", "?app=tuna&lang=de"), { redirect: "https://www.bennowo.de/feedback?app=tuna&lang=de" });
    assert.deepEqual(route("trackstar.bennowo.de", "/imprint"), { redirect: "https://www.bennowo.de/imprint?app=trackstar" });
});

test("old /apps/ addresses move to the subdomain", () => {
    assert.deepEqual(route("www.bennowo.de", "/apps/tuna/privacy"), { redirect: "https://tuna.bennowo.de/privacy" });
    assert.deepEqual(route("bennowo.de", "/apps/stash/", "?x=1"), { redirect: "https://stash.bennowo.de/?x=1" });
    assert.deepEqual(route("stash.bennowo.de", "/apps/stash/"), { redirect: "https://stash.bennowo.de/" });
    assert.equal(route("www.bennowo.de", "/apps/tuna/icon.png"), null); // files stay put
    assert.equal(route("www.bennowo.de", "/apps/tuna/feedback"), null); // vercel.json redirects it
});

test("the portfolio itself and other hosts are left alone", () => {
    assert.equal(route("www.bennowo.de", "/projects"), null);
    assert.equal(route("portfolio-git-main.vercel.app", "/"), null);
    assert.deepEqual(route("nope.bennowo.de", "/x"), { redirect: "https://www.bennowo.de/" });
});

test("locally the same on *.localhost", () => {
    assert.deepEqual(route("stash.localhost:3002", "/"), { rewrite: "/apps/stash/" });
    assert.deepEqual(route("localhost:3002", "/apps/tuna/"), { redirect: "http://tuna.localhost:3002/" });
    assert.deepEqual(route("stash.localhost:3002", "/projects"), { redirect: "http://localhost:3002/projects" });
});
