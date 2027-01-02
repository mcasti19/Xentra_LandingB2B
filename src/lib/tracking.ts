export const META_PIXEL_ID_REGEX = /^\d{10,20}$/;

const UTM_STORAGE_KEY = "xentra_b2b_utms";
const MAX_UTM_LENGTH = 100;

export interface UtmParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
}

const EMPTY_UTMS: UtmParams = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_content: "",
  utm_term: "",
};

const UTM_KEYS: readonly (keyof UtmParams)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
];

export type MetaEventName = "PageView" | "Lead" | "Contact" | "ViewContent";
export type MetaEventPayload = Record<string, string | number | boolean>;

type FbqFunction = (
  command: "init" | "track",
  eventOrId: string,
  params?: MetaEventPayload,
  options?: { eventID?: string }
) => void;

declare global {
  interface Window {
    fbq?: FbqFunction;
  }
}

export function getMetaPixelId(): string | null {
  const raw = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() ?? "";
  return META_PIXEL_ID_REGEX.test(raw) ? raw : null;
}

function readUrlUtms(): Partial<UtmParams> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const result: Partial<UtmParams> = {};

  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) {
      result[key] = value.slice(0, MAX_UTM_LENGTH);
    }
  }

  return result;
}

function readSessionUtms(): Partial<UtmParams> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};

    const record = parsed as Record<string, unknown>;
    const result: Partial<UtmParams> = {};
    for (const key of UTM_KEYS) {
      const value = record[key];
      if (typeof value === "string" && value.trim()) {
        result[key] = value.trim().slice(0, MAX_UTM_LENGTH);
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function captureUtmParams(): void {
  if (typeof window === "undefined") return;
  const fromUrl = readUrlUtms();
  if (Object.keys(fromUrl).length === 0) return;

  const merged: UtmParams = {
    ...EMPTY_UTMS,
    ...readSessionUtms(),
    ...fromUrl,
  };

  try {
    window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(merged));
  } catch {
    // sessionStorage unavailable (e.g. strict privacy mode) — silently ignore.
  }
}

export function getStoredUtmParams(): UtmParams {
  return {
    ...EMPTY_UTMS,
    ...readSessionUtms(),
    ...readUrlUtms(),
  };
}

export function generateEventId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}:${crypto.randomUUID()}`;
  }
  return `${prefix}:${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") {
    return undefined;
  }

  const entry = document.cookie
    .split("; ")
    .find((row) => row.startsWith(`${name}=`));

  if (!entry) {
    return undefined;
  }

  const value = decodeURIComponent(entry.slice(name.length + 1)).trim();
  return value || undefined;
}

export function getMetaCookies(): { fbp?: string; fbc?: string } {
  if (typeof window === "undefined") {
    return {};
  }

  const fbp = readCookie("_fbp");
  let fbc = readCookie("_fbc");

  if (!fbc) {
    const fbclid = new URLSearchParams(window.location.search).get("fbclid")?.trim();
    if (fbclid) {
      fbc = `fb.1.${Math.floor(Date.now() / 1000)}.${fbclid}`;
    }
  }

  return {
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
  };
}

export function trackMetaEvent(
  eventName: MetaEventName,
  params?: MetaEventPayload,
  eventId?: string
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;

  if (eventId) {
    window.fbq("track", eventName, params ?? {}, { eventID: eventId });
    return;
  }

  window.fbq("track", eventName, params ?? {});
}
