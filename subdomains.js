// Every app site in public/apps/<app>/ also lives on its own subdomain: stash.bennowo.de/x shows
// /apps/stash/x. One function decides for each request; middleware.ts runs it on Vercel, server.js
// locally (there the hosts are stash.localhost:3002 and localhost:3002). CommonJS: Vercel compiles
// middleware.ts to require(), which can't load an ES module.
//
// route(host, path, search) returns { rewrite: "/apps/…" }, { redirect: "https://…" } or null (serve as is).

const APPS = ["stash", "tuna", "trackstar", "screenshot-studio", "xmas-mapper", "bob-dashboard", "magpie"];

const ROOTS = ["bennowo.de", "localhost"];
// portfolio pages the app sites link to; on a subdomain they redirect to the portfolio
const PORTFOLIO = ["/projects", "/about", "/feedback", "/imprint"];
// files every site shares from the root
const SHARED = ["/css/", "/scripts/", "/fonts/", "/api/", "/data/", "/sw.js", "/manifest.webmanifest"];

const isFile = (path) => /\.[a-z0-9]+$/i.test(path);

function route(host, path, search = "") {
    const [hostname, port] = (host || "").toLowerCase().split(":");
    const root = ROOTS.find((r) => hostname === r || hostname.endsWith("." + r));
    if (!root) return null; // preview URLs and the like: the portfolio, untouched
    const sub = hostname.slice(0, -root.length).replace(/\.$/, "");
    const origin = (name) => `${root === "localhost" ? "http" : "https"}://${name ? name + "." : ""}${root}${port ? ":" + port : ""}`;
    const main = origin(root === "localhost" ? "" : "www");
    const appPage = path.match(/^\/apps\/([^/]+)(\/.*)?$/);

    if (sub === "" || sub === "www") {
        // the old addresses, still in App Store listings and app builds: bennowo.de/apps/tuna/privacy → tuna.bennowo.de/privacy
        if (appPage && APPS.includes(appPage[1]) && !isFile(path) && !PORTFOLIO.includes(appPage[2])) {
            return { redirect: origin(appPage[1]) + (appPage[2] || "/") + search };
        }
        return null;
    }
    if (!APPS.includes(sub)) return { redirect: main + "/" }; // a subdomain no app has

    if (SHARED.some((s) => path.startsWith(s)) || (appPage && isFile(path))) return null;
    if (PORTFOLIO.includes(path)) {
        // feedback and imprint say which app they are about
        const query = search || (path === "/feedback" || path === "/imprint" ? `?app=${sub}` : "");
        return { redirect: main + path + query };
    }
    // links written for the old layout (/apps/stash/, /apps/tuna/privacy) go to the clean address
    if (appPage && APPS.includes(appPage[1])) return { redirect: origin(appPage[1]) + (appPage[2] || "/") + search };
    return { rewrite: `/apps/${sub}${path}` };
}

module.exports = { APPS, route };
