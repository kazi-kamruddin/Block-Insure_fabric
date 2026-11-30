import { existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, devices } from "@playwright/test";

const port = 3247;
const baseURL = `http://127.0.0.1:${port}`;
const reviewRoot = resolve(__dirname, "../../ai-handoffs/ui-overhaul");
const runtime = resolve(reviewRoot, "runtime-repo/apps/web");
const state = resolve(runtime, ".synthetic-state");

if (!existsSync(resolve(runtime, ".next/standalone/server.js"))) {
  throw new Error("Build the isolated UI review runtime before running these tests.");
}

for (const directory of [runtime, resolve(runtime, ".next/standalone")]) {
  if (readdirSync(directory).some((name) => /^\.env(?:$|\.(?!example$))/.test(name))) {
    throw new Error("The isolated UI review runtime must contain no local environment files.");
  }
}

export default defineConfig({
  testDir: "./e2e/ui-review",
  testMatch: "**/*.review.ts",
  outputDir: resolve(reviewRoot, "test-results"),
  reporter: [["list"]],
  workers: 1,
  use: {
    ...devices["Desktop Edge"],
    channel: "msedge",
    baseURL,
    serviceWorkers: "block",
    reducedMotion: "reduce",
    video: "off",
    trace: "off",
  },
  webServer: process.env.UI_REVIEW_REUSE_SERVER === "true" ? undefined : {
    command: "npm run start",
    cwd: runtime,
    url: `${baseURL}/api/health/live`,
    reuseExistingServer: false,
    timeout: 30_000,
    env: {
      HOSTNAME: "127.0.0.1",
      PORT: String(port),
      APP_ORIGIN: baseURL,
      ENABLE_DEMO_AUTH: "true",
      AUTH_SECRET: "synthetic-ui-review-test-secret-not-for-deployment",
      SESSION_COOKIE_SECURE: "false",
      SHOW_LEGACY_POLICYHOLDER_LOGIN: "true",
      FABRIC_NETWORK_ROOT: resolve(state, "unavailable-network"),
      FABRIC_CHANNEL_NAME: "insurance-dev-lite-190",
      FABRIC_CHAINCODE_NAME: "insurance-contract",
      FABRIC_DEV_LITE_BANK_CUSTODY: "gateway",
      FABRIC_MEDICAL_REVIEW_ENABLED: "true",
      DEV_LITE_ONBOARDING: "true",
      AUTH_SESSION_STATE_ROOT: resolve(state, "sessions"),
      CUSTOMER_STATE_ROOT: resolve(state, "customers"),
      EVENT_PROJECTION_ROOT: resolve(state, "events"),
      EVIDENCE_STORAGE_ROOT: resolve(state, "evidence"),
      OTP_STATE_ROOT: resolve(state, "otp"),
      WORKFLOW_OPERATION_ROOT: resolve(state, "workflows"),
      EMAIL_GATEWAY_URL: "",
      MEDICAL_FINDINGS_ROOT: "",
      NEXT_TELEMETRY_DISABLED: "1",
    },
  },
});
