import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: [
    "public/recovery-worker.js",
    "lighthouserc.cjs",
    "scripts/analytics-smoke.mjs",
    "scripts/analytics-*-smoke.mjs",
  ],
};

export default config;
