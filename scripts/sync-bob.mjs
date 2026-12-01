// Builds the bob dashboard demo (/apps/bob-dashboard/demo/) from ../bob-homeassistant-dashboard:
// index.html and settings.html each become one minified file with every script, style and SVG inlined.
// api/settings.js is replaced by bob-demo-shim.js, which stands in for the repo's server.py
// (settings, alarm and uploads in the visitor's localStorage). Only the icon font stays a file:
// the panel's icon picker fetches its CSS.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve(import.meta.dirname, "../../bob-homeassistant-dashboard");
const OUT = path.resolve(import.meta.dirname, "../public/apps/bob-dashboard/demo");
const SHIM = path.join(import.meta.dirname, "bob-demo-shim.js");

const read = (file) => fs.readFileSync(path.join(SRC, file), "utf8");
const minify = (code, loader) =>
    execFileSync("npx", ["--yes", "esbuild@0.24.0", "--minify", `--loader=${loader}`], { input: code, encoding: "utf8" }).trim();
// The page's scripts in load order as one script; they share globals anyway, as classic scripts
const scripts = (files) =>
    `<script>${minify(files.map((file) => (file === "api/settings.js" ? fs.readFileSync(SHIM, "utf8") : read(file))).join(";\n"), "js").replaceAll("</script", "<\\/script")}</script>`;
// url("x.svg") in a stylesheet -> a data: URL, since the page no longer sits next to it
const style = (file) =>
    `<style>${minify(read(file).replace(/url\("([\w-]+\.svg)"\)/g, (_, svg) => `url("data:image/svg+xml,${encodeURIComponent(read(path.join(path.dirname(file), svg)))}")`), "css")}</style>`;
// Indentation and HTML comments; the few small inline scripts left have no multi-line strings
const compact = (html) => html.replace(/<!--[\s\S]*?-->/g, "").replace(/\n\s+/g, "\n");

function replaceOnce(html, pattern, replacement) {
    if (!pattern.test(html)) throw new Error(`sync-bob: ${pattern} not found, the dashboard's HTML changed`);
    return html.replace(pattern, replacement);
}

// index.html writes its stylesheet and script tags with document.write (cache-busting on the kiosk)
let index = compact(read("index.html"));
index = replaceOnce(index, /<script>\s*\/\/ Cache-busting[\s\S]*?<\/script>/, () => style("assets/style.css"));
index = replaceOnce(index, /<script>\s*\/\/ Load order matters[\s\S]*?<\/script>/, (block) =>
    scripts([...block.matchAll(/"([\w/.-]+\.js)"/g)].map(([, file]) => file)),
);

let settings = compact(read("settings.html"));
settings = replaceOnce(settings, /<link rel="stylesheet" href="panel\/panel\.css" \/>/, () => style("panel/panel.css"));
settings = replaceOnce(settings, /(?:<script src="[\w/.-]+\.js"><\/script>\s*)+/, (block) =>
    scripts([...block.matchAll(/src="([\w/.-]+\.js)"/g)].map(([, file]) => file)),
);

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "index.html"), index);
fs.writeFileSync(path.join(OUT, "settings.html"), settings);
fs.cpSync(path.join(SRC, "assets/vendor/mdi"), path.join(OUT, "assets/vendor/mdi"), { recursive: true });

// Every script and stylesheet must be inline now; a leftover src= would 404 on the site
for (const file of ["index.html", "settings.html"]) {
    const html = fs.readFileSync(path.join(OUT, file), "utf8");
    const left = html.match(/<script src=|document\.write|href="(?!https:|assets\/vendor\/mdi\/|\.\/)[^"]+\.css"/);
    if (left) throw new Error(`sync-bob: ${file} still loads ${left[0]}`);
}
console.log(`sync-bob: built ${path.relative(process.cwd(), OUT)}`);
