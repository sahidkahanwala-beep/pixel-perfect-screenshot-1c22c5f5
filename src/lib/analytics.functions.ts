import { createServerFn } from "@tanstack/react-start";

// The GA4 measurement ID is public by design (it ships in gtag.js); it is stored as a secret only for config.
export const getAnalyticsId = createServerFn({ method: "GET" }).handler(async () => {
  const id = process.env["GOOGLE_ANALYTICS_MEASUREMENT_ID"] ?? "";
  return /^G-[A-Z0-9]+$/.test(id.trim()) ? id.trim() : "";
});
