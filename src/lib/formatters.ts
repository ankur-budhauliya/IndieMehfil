import type { EventStatus } from "@/types";

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatEventDate(dateIso: string): string {
  const date = new Date(dateIso);
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

export function formatEventCompactDate(dateIso: string): {
  day: string;
  month: string;
  weekday: string;
} {
  const date = new Date(dateIso);
  const day = new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    timeZone: "Asia/Kolkata",
  }).format(date);
  const month = new Intl.DateTimeFormat("en-IN", {
    month: "short",
    timeZone: "Asia/Kolkata",
  })
    .format(date)
    .toUpperCase();
  const weekday = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    timeZone: "Asia/Kolkata",
  })
    .format(date)
    .toUpperCase();

  return { day, month, weekday };
}

export function getEventStatusMeta(
  status: EventStatus,
  seatsRemaining: number
): {
  label: string;
  tone: "crimson" | "neutral" | "muted";
} {
  if (status === "sold-out" || seatsRemaining <= 0) {
    return { label: "SOLD OUT", tone: "muted" };
  }
  if (status === "selling-fast" || seatsRemaining <= 20) {
    return { label: `${seatsRemaining} PASSES LEFT`, tone: "crimson" };
  }
  return { label: "PASSES OPEN", tone: "neutral" };
}
