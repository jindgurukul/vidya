import { cacheLife } from "next/cache";

// Events and gallery albums added in the jindgurukul admin panel for this website.
// Server only: call it from server components.
const API_URL = (process.env.NEXT_PUBLIC_BASE_API_URL || "https://api.jindgurukul.in/v1").replace(/\/+$/, "");
const WEBSITE = "jindvidyapeeth"; // key from the API's src/departments.php

// Cached for about a minute. A failed request throws, so errors are never cached.
// Returns null when the item does not exist.
async function apiGet(endpoint, filters) {
  "use cache";
  cacheLife("minutes");

  const query = new URLSearchParams({ department: WEBSITE, ...filters });
  const res = await fetch(`${API_URL}/${endpoint}?${query}`, { signal: AbortSignal.timeout(8000) });
  if (res.status === 404) return null;
  const body = await res.json();
  if (!res.ok || body.status !== true) throw new Error(body.message || `API error ${res.status}`);
  return body.data;
}

export async function getEvents() {
  const [upcoming, past] = await Promise.all([
    apiGet("events", { upcoming: "true", limit: "100" }),
    apiGet("events", { past: "true", limit: "60" }),
  ]);
  // The API lists the latest first; upcoming events read better soonest first
  return { upcoming: [...(upcoming ?? [])].reverse(), past: past ?? [] };
}

export async function getEvent(slug) {
  const events = await apiGet("events", { slug, limit: "1" });
  return events?.[0] ?? null;
}

export async function getAlbums() {
  return (await apiGet("gallery/index", { platform: "website", limit: "100" })) ?? [];
}

export async function getAlbum(slug) {
  return apiGet("gallery/index", { platform: "website", slug, images_limit: "500" });
}

/* ---------- Formatting ---------- */

export function formatDate(date) {
  return new Date(`${date.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function eventDates(e) {
  const start = formatDate(e.start_date);
  return e.end_date && e.end_date !== e.start_date ? `${start} – ${formatDate(e.end_date)}` : start;
}

export function eventTimes(e) {
  const time = (t) =>
    t
      ? new Date(`1970-01-01T${t}Z`).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })
      : "";
  return [time(e.start_time), time(e.end_time)].filter(Boolean).join(" – ");
}
