export interface EnvConfig {
  apiBaseUrl: string;
  useMockData: boolean;
  siteUrl: string;
  apiTimeoutMs: number;
}

const DEFAULT_PRODUCTION_SITE_URL = "https://indiemehfil.com";

function isNonProductionHost(hostname: string): boolean {
  const normalized = hostname.toLowerCase();
  return (
    normalized === "localhost" ||
    normalized === "127.0.0.1" ||
    normalized.startsWith("localhost:") ||
    normalized.startsWith("127.0.0.1:") ||
    normalized.endsWith(".vercel.app")
  );
}

function resolveProductionSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    try {
      const parsed = new URL(
        explicit.startsWith("http") ? explicit : `https://${explicit}`
      );
      if (!isNonProductionHost(parsed.host)) {
        return parsed.origin;
      }
    } catch {
      // Fall through to Vercel production host / canonical fallback
    }
  }

  const vercelProductionHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProductionHost && !isNonProductionHost(vercelProductionHost)) {
    return `https://${vercelProductionHost.replace(/\/+$/, "")}`;
  }

  return DEFAULT_PRODUCTION_SITE_URL;
}

const rawApiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() ||
  "http://localhost:8080/api/v1";

const rawUseMock = process.env.NEXT_PUBLIC_USE_MOCK_DATA?.trim();

export const envConfig: EnvConfig = {
  apiBaseUrl: rawApiBaseUrl.replace(/\/+$/, ""),
  // Defaults to true until NEXT_PUBLIC_USE_MOCK_DATA is explicitly set to "false"
  useMockData: rawUseMock !== "false",
  siteUrl: resolveProductionSiteUrl(),
  apiTimeoutMs: 10000,
};
