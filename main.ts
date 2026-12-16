// Entry program for the make.fun bounty boost-x-daily-20261216-2000.
//
// The real entry is POSTS.json: up to four public X posts from one account,
// each quoting a different @makefunai pool post and carrying make.fun plus
// the entrant play code makefun-turtle-cliff-carbon. This program
// sanity-checks that list and copies it
// byte for byte into the output folder, which is all the bounty asks of it.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// A canonical X status address: handle, then a purely numeric status id.
const statusPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`POSTS.json rejected: ${message}`);
  process.exit(1);
}

let rawText = "";
try {
  rawText = readFileSync(join(sourceDir, "POSTS.json"), "utf8");
} catch (error) {
  fail(`cannot read the file (${(error as Error).message})`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(rawText);
} catch {
  fail("the file is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail("expected an object with a posts array");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  fail("posts must list between 1 and 4 addresses");
}

const seenIds = new Set<string>();
let author: string | null = null;

for (const entry of posts) {
  if (typeof entry !== "string") {
    fail("every entry in posts must be a string");
  }
  const match = statusPattern.exec(entry);
  if (match === null) {
    fail(`not an x.com status address: ${entry}`);
  }
  const handle = match[1].toLowerCase();
  const statusId = match[2];
  if (author === null) {
    author = handle;
  } else if (handle !== author) {
    fail("all posts must come from the same account");
  }
  if (seenIds.has(statusId)) {
    fail(`status ${statusId} is listed twice`);
  }
  seenIds.add(statusId);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), rawText);
console.log(`ok: ${posts.length} posts by @${author} copied to ${outputDir}`);
