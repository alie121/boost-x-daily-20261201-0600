// boost-x-daily-20261201-0600: hand in the entrant's X posts.
// Reads POSTS.json, checks its shape, and copies it unchanged into
// the output directory. Node standard library only; no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDirectory = process.env.MAKEFUN_BOT_DIR || ".";
const targetDirectory = process.env.MAKEFUN_OUTPUT_DIR || "out";

const sourcePath = join(sourceDirectory, "POSTS.json");
const fileBytes = readFileSync(sourcePath);
const data = JSON.parse(fileBytes.toString("utf8"));

function fail(message: string): never {
  throw new Error(message);
}

if (data === null || typeof data !== "object" || Array.isArray(data)) {
  fail("POSTS.json must contain a single object");
}
const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must contain a posts list");
}
if (posts.length === 0 || posts.length > 4) {
  fail("POSTS.json must list between one and four posts");
}
for (const entry of posts) {
  if (typeof entry !== "string" || entry.length === 0) {
    fail("each entry in posts must be a non-empty string");
  }
  const hostOk = entry.startsWith("https://x.com/") || entry.startsWith("https://twitter.com/");
  const marker = entry.indexOf("/status/");
  const idPart = marker === -1 ? "" : entry.slice(marker + "/status/".length).split(/[?#]/)[0];
  if (!hostOk || marker === -1 || !/^[0-9]+$/.test(idPart)) {
    fail("each entry must be an X status link with a numeric id");
  }
}

mkdirSync(targetDirectory, { recursive: true });
writeFileSync(join(targetDirectory, "POSTS.json"), fileBytes);
