import { envConfig } from "@/config/env";
import type { ContactFormValues } from "@/lib/validators";
import type { ApiResponse } from "@/types";
import { httpClient } from "./http-client";

export interface ContactSubmissionResult {
  referenceId: string;
  mode: "DEMO_PREVIEW" | "LIVE_API";
  submittedAt: string;
  payload: ContactFormValues;
  notice: string;
}

export const contactService = {
  async submitEnquiry(
    payload: ContactFormValues
  ): Promise<ApiResponse<ContactSubmissionResult>> {
    if (!envConfig.useMockData) {
      return httpClient.post<ApiResponse<ContactSubmissionResult>>(
        "/contact",
        payload
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 350));

    const code = Math.random().toString(36).substring(2, 7).toUpperCase();
    return {
      data: {
        referenceId: `DEMO-${code}`,
        mode: "DEMO_PREVIEW",
        submittedAt: new Date().toISOString(),
        payload,
        notice:
          "Demonstration Preview: Your enquiry passed frontend validation. No real email or server message was sent because a backend service is not connected yet.",
      },
      timestamp: new Date().toISOString(),
      source: "mock",
    };
  },
};
