export interface EnvConfig {
  apiBaseUrl: string;
  useMockData: boolean;
  siteUrl: string;
  apiTimeoutMs: number;
}

const rawApiBaseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL?.trim() || "http://localhost:8080/api/v1";

const rawUseMock = process.env.NEXT_PUBLIC_USE_MOCK_DATA?.trim();

export const envConfig: EnvConfig = {
  apiBaseUrl: rawApiBaseUrl.replace(/\/+$/, ""),
  // Defaults to true until NEXT_PUBLIC_USE_MOCK_DATA is explicitly set to "false"
  useMockData: rawUseMock !== "false",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
    "http://localhost:3000",
  apiTimeoutMs: 10000,
};
