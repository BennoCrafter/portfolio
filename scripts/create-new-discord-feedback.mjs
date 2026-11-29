// Creates a Discord text channel plus a webhook in it, saves the webhook URL to .env as
// DISCORD_WEBHOOK_<CHANNEL> and pushes that one variable to Vercel.
// Run: node scripts/create-new-discord-feedback.mjs screenshot-studio --name "Screenshot Studio" --avatar public/apps/screenshot-studio/icon.png
//   --name    name the messages are posted under (default: Feedback)
//   --avatar  avatar image, a file path or an https URL (default: Discord's)
//   → channel #screenshot-studio, variable DISCORD_WEBHOOK_SCREENSHOT_STUDIO (add the app with channel "SCREENSHOT_STUDIO" to api/_feedback-config.js).
// Needs in .env (never pushed to Vercel):
//   DISCORD_BOT_TOKEN           bot in the server with the Manage Channels and Manage Webhooks permissions
//   DISCORD_BOT_GUILD_ID        server id (Developer Mode → right-click the server → Copy Server ID)
//   DISCORD_BOT_CATEGORY_ID     optional: category to put the channel in
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { parseArgs } from "node:util";

const envFile = new URL("../.env", import.meta.url);
process.loadEnvFile(envFile);
const { DISCORD_BOT_TOKEN: token, DISCORD_BOT_GUILD_ID: guild, DISCORD_BOT_CATEGORY_ID: category } = process.env;
const { values: args, positionals } = parseArgs({ options: { name: { type: "string" }, avatar: { type: "string" } }, allowPositionals: true });
const name = positionals[0]?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

if (!name) fail("Usage: node scripts/create-new-discord-feedback.mjs <channel-name> [--name <webhook name>] [--avatar <file or url>]");
if (!token || !guild) fail("Set DISCORD_BOT_TOKEN and DISCORD_BOT_GUILD_ID in .env.");

const variable = `DISCORD_WEBHOOK_${name.replace(/-/g, "_").toUpperCase()}`;
const env = readFileSync(envFile, "utf8");
// Stops before creating a second channel for the same app.
if (new RegExp(`^\\s*${variable}\\s*=\\s*\\S`, "m").test(env)) fail(`${variable} is already set in .env.`);

const avatarData = await avatar(args.avatar); // before the channel, so a bad path leaves nothing behind
const channel = await discord(`/guilds/${guild}/channels`, { name, type: 0, parent_id: category || undefined });
const webhook = await discord(`/channels/${channel.id}/webhooks`, { name: args.name || "Feedback", avatar: avatarData });
const url = `https://discord.com/api/webhooks/${webhook.id}/${webhook.token}`;

const line = `${variable}=${url}`;
const blank = new RegExp(`^\\s*${variable}\\s*=.*$`, "m");
writeFileSync(envFile, blank.test(env) ? env.replace(blank, line) : `${env.replace(/\n?$/, "\n")}${line}\n`);
console.log(`Created #${name} and saved ${variable} to .env.`);

const push = spawnSync("node", [new URL("push-env.mjs", import.meta.url).pathname, variable], { stdio: "inherit" });
process.exit(push.status ?? 1);

async function discord(path, body) {
    const res = await fetch(`https://discord.com/api/v10${path}`, {
        method: "POST",
        headers: { Authorization: `Bot ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!res.ok) fail(`Discord ${path}: ${res.status} ${await res.text()}`);
    return res.json();
}

// Discord wants the avatar as a data URI.
async function avatar(source) {
    if (!source) return undefined;
    let bytes, type;
    if (/^https?:\/\//.test(source)) {
        const res = await fetch(source);
        if (!res.ok) fail(`Avatar ${source}: ${res.status}`);
        bytes = Buffer.from(await res.arrayBuffer());
        type = res.headers.get("content-type");
    } else {
        bytes = readFileSync(source);
        type = { jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp" }[source.split(".").pop().toLowerCase()] || "image/png";
    }
    return `data:${type};base64,${bytes.toString("base64")}`;
}

function fail(message) {
    console.error(message);
    process.exit(1);
}
