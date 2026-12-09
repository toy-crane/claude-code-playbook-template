// Runs on `bun install` (postinstall) so the Chromium build that matches this
// project's @playwright/test version is always present. Playwright keeps one
// build per version in a shared cache and finishes at once when it is there.
//
// Skipped where browsers are provided another way: CI installs them in its own
// step, Vercel builds never run E2E, and PLAYWRIGHT_CHROMIUM_PATH points at a
// browser that is already installed. A failed download only warns, so an
// offline `bun install` still succeeds.

import { spawnSync } from "node:child_process";

const skipReasons: [string, string | undefined][] = [
  ["CI", process.env.CI],
  ["Vercel", process.env.VERCEL],
  ["PLAYWRIGHT_CHROMIUM_PATH", process.env.PLAYWRIGHT_CHROMIUM_PATH],
];
const skipReason = skipReasons.find(([, value]) => value)?.[0];

if (skipReason) {
  console.log(`Skipping Playwright browser install (${skipReason}).`);
} else {
  const result = spawnSync("bunx", ["playwright", "install", "chromium"], {
    stdio: "inherit",
  });
  if (result.status !== 0) {
    console.warn(
      "Playwright browser install failed. Run `bunx playwright install chromium` before E2E."
    );
  }
}
