import { envConfig } from "@/config/env";
import type {
  ApiResponse,
  NewsletterSubscriptionRequest,
  NewsletterSubscriptionResponse,
} from "@/types";
import { httpClient } from "./http-client";

export const newsletterService = {
  async subscribe(
    payload: NewsletterSubscriptionRequest
  ): Promise<ApiResponse<NewsletterSubscriptionResponse>> {
    if (!envConfig.useMockData) {
      return httpClient.post<ApiResponse<NewsletterSubscriptionResponse>>(
        "/newsletter/subscribe",
        payload
      );
    }

    await new Promise((resolve) => setTimeout(resolve, 350));

    return {
      data: {
        subscribed: true,
        email: payload.email,
        message:
          "Demonstration Preview: Newsletter signup validated on the frontend.",
      },
      timestamp: new Date().toISOString(),
      source: "mock",
    };
  },
};
