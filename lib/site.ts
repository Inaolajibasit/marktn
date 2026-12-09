const configuredUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.marktn.com",
);

// Older environment settings must not publish SEO URLs on the retired domain.
const legacyHosts = ["marktnpr.com", "www.marktnpr.com"];
export const SITE_URL = legacyHosts.includes(configuredUrl.hostname)
  ? "https://www.marktn.com"
  : configuredUrl.origin;
