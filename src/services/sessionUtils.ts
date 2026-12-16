/**
 * Anonymous Visitor & Session Identifier Utilities for Analytics, Telemetry, Reactions, and Reading Sessions
 */

const VISITOR_ID_KEY = "fiestro_visitor_id";
const SESSION_UUID_KEY = "fiestro_session_uuid";

function generateUUID(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(^|;\\s*)(${name})=([^;]*)`));
  return match ? decodeURIComponent(match[3]) : null;
}

function setCookie(name: string, value: string, maxAgeSeconds?: number): void {
  if (typeof document === "undefined") return;
  let cookieStr = `${name}=${encodeURIComponent(value)}; path=/; SameSite=Lax`;
  if (maxAgeSeconds) {
    cookieStr += `; max-age=${maxAgeSeconds}`;
  }
  document.cookie = cookieStr;
}

/**
 * Get or create a persistent Visitor ID across browser sessions (1 year lifetime)
 */
export function getVisitorId(): string {
  if (typeof window === "undefined") return "";

  try {
    let visitorId = localStorage.getItem(VISITOR_ID_KEY) || getCookie(VISITOR_ID_KEY);
    if (!visitorId) {
      visitorId = generateUUID();
      localStorage.setItem(VISITOR_ID_KEY, visitorId);
    }
    // Sync cookie for backend request correlation
    setCookie(VISITOR_ID_KEY, visitorId, 365 * 24 * 60 * 60);
    return visitorId;
  } catch {
    return generateUUID();
  }
}

/**
 * Get or create a Session UUID for the current browser session
 */
export function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return "";

  try {
    let sessionUuid = sessionStorage.getItem(SESSION_UUID_KEY) || getCookie("blog_session_id");
    if (!sessionUuid) {
      sessionUuid = generateUUID();
      sessionStorage.setItem(SESSION_UUID_KEY, sessionUuid);
    }
    // Sync session cookie for backend routes
    setCookie("blog_session_id", sessionUuid);
    return sessionUuid;
  } catch {
    return generateUUID();
  }
}

export const getSessionUuid = getOrCreateSessionId;

/**
 * Parse UTM query parameters from current URL
 */
export function getUtmParameters(): {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
} {
  if (typeof window === "undefined") return {};

  try {
    const params = new URLSearchParams(window.location.search);
    return {
      utm_source: params.get("utm_source") || undefined,
      utm_medium: params.get("utm_medium") || undefined,
      utm_campaign: params.get("utm_campaign") || undefined,
      utm_term: params.get("utm_term") || undefined,
      utm_content: params.get("utm_content") || undefined,
    };
  } catch {
    return {};
  }
}
