"use server";

import {
  apiFetch,
  type NewsletterSubscribeRequest,
  type NewsletterSubscribeResponse,
} from "@/lib/api/client";

export async function subscribeNewsletterAction(
  payload: NewsletterSubscribeRequest,
): Promise<NewsletterSubscribeResponse> {
  return apiFetch<NewsletterSubscribeResponse>("/api/v1/newsletter/subscribe", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
