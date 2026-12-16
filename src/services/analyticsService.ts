import { getVisitorId, getSessionUuid, getUtmParameters } from "./sessionUtils";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://cms.fiestroevents.com/api/v1";

export interface PageViewPayload {
  visitor_id?: string;
  session_uuid?: string;
  page_url?: string;
  page_slug?: string;
  page_title?: string;
  referrer?: string;
  screen_resolution?: string;
  language?: string;
  timezone?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
}

export interface EventPayload {
  event_name: string;
  properties?: Record<string, any>;
  visitor_id?: string;
  session_uuid?: string;
  page_url?: string;
  page_slug?: string;
}

/**
 * Track an anonymous page view to backend visitor analytics (POST /analytics/page-view)
 */
export async function trackPageView(payload: Partial<PageViewPayload> = {}): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    const visitorId = payload.visitor_id || getVisitorId();
    const sessionUuid = payload.session_uuid || getSessionUuid();
    const utms = getUtmParameters();

    const pageUrl = payload.page_url || window.location.href;
    const pageSlug =
      payload.page_slug ||
      window.location.pathname.replace(/^\/+|\/+$/g, "") ||
      "/";

    const body: PageViewPayload = {
      visitor_id: visitorId,
      session_uuid: sessionUuid,
      page_url: pageUrl,
      page_slug: pageSlug,
      page_title: payload.page_title || document.title || undefined,
      referrer: payload.referrer || document.referrer || undefined,
      screen_resolution:
        payload.screen_resolution ||
        `${window.screen?.width || 0}x${window.screen?.height || 0}`,
      language: payload.language || navigator?.language || undefined,
      timezone:
        payload.timezone ||
        Intl?.DateTimeFormat()?.resolvedOptions()?.timeZone ||
        undefined,
      utm_source: payload.utm_source || utms.utm_source,
      utm_medium: payload.utm_medium || utms.utm_medium,
      utm_campaign: payload.utm_campaign || utms.utm_campaign,
      utm_term: payload.utm_term || utms.utm_term,
      utm_content: payload.utm_content || utms.utm_content,
    };

    await fetch(`${API_BASE_URL}/analytics/page-view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    });
  } catch (err) {
    // Non-blocking telemetry failure
    console.debug("[Visitor Analytics] Page view tracking error:", err);
  }
}

/**
 * Track a custom user event (CTA click, form submission, etc.) (POST /analytics/event)
 */
export async function trackEvent(payload: EventPayload): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    const visitorId = payload.visitor_id || getVisitorId();
    const sessionUuid = payload.session_uuid || getSessionUuid();
    const pageUrl = payload.page_url || window.location.href;
    const pageSlug =
      payload.page_slug ||
      window.location.pathname.replace(/^\/+|\/+$/g, "") ||
      "/";

    const body: EventPayload = {
      visitor_id: visitorId,
      session_uuid: sessionUuid,
      event_name: payload.event_name,
      properties: payload.properties,
      page_url: pageUrl,
      page_slug: pageSlug,
    };

    await fetch(`${API_BASE_URL}/analytics/event`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    });
  } catch (err) {
    console.debug("[Visitor Analytics] Event tracking error:", err);
  }
}

/**
 * Record a page view on a CMS Page entity (POST /pages/:pageId/analytics/view)
 */
export async function trackPageAnalyticsView(pageId: number): Promise<void> {
  if (typeof window === "undefined" || !pageId) return;

  try {
    await fetch(`${API_BASE_URL}/pages/${pageId}/analytics/view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
    });
  } catch (err) {
    console.debug("[Page Analytics] Page view access error:", err);
  }
}
