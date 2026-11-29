// Copies every variable in .env to the linked Vercel project (production and preview),
// overwriting existing values. Run: npm run env:push (the Vercel CLI asks you to log in the first time).
// Values go in over stdin, so they never appear in the process list or shell history.
// Pass names to push only those: node scripts/push-env.mjs DISCORD_WEBHOOK_TUNA
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const only = process.argv.slice(2);
const vars = readFileSync(new URL("../.env", import.meta.url), "utf8")
    .split("\n")
    .map((line) => line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/))
    .filter(Boolean)
    .map(([, name, value]) => [name, value.replace(/^(['"])(.*)\1$/, "$2")])
    .filter(([name]) => !name.startsWith("DISCORD_BOT_")) // setup secrets for create-new-discord-feedback, Vercel doesn't need them
    .filter(([name]) => !only.length || only.includes(name));

if (!vars.length) {
    console.error("No variables in .env.");
    process.exit(1);
}

for (const [name, value] of vars) {
    if (!value) {
        console.log(`skip ${name}: empty in .env`);
        continue;
    }
    const result = spawnSync(
        "npx",
        ["--yes", "vercel@latest", "env", "add", name, "--environment", "production,preview", "--force", "--sensitive"],
        { input: value, stdio: ["pipe", "inherit", "inherit"] },
    );
    if (result.status !== 0) {
        console.error(`Stopped at ${name}.`);
        process.exit(result.status ?? 1);
    }
}
console.log("Done. New values apply from the next deployment (push a commit or run: npx vercel --prod).");
