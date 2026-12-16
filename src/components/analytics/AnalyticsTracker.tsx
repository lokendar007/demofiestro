"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackPageView, trackEvent } from "@/services/analyticsService";

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPathRef = useRef<string>("");

  // Track page view on route change
  useEffect(() => {
    const currentUrl = window.location.href;
    const currentPathWithQuery = `${pathname}${
      searchParams?.toString() ? `?${searchParams.toString()}` : ""
    }`;

    // Prevent duplicate tracks for the same path in immediate succession
    if (lastTrackedPathRef.current !== currentPathWithQuery) {
      lastTrackedPathRef.current = currentPathWithQuery;
      trackPageView({
        page_url: currentUrl,
        page_slug: pathname.replace(/^\/+|\/+$/g, "") || "/",
        page_title: document.title,
      });
    }
  }, [pathname, searchParams]);

  // Global event delegation for clicks on call, whatsapp, and tagged action buttons
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a, button") as
        | HTMLAnchorElement
        | HTMLButtonElement
        | null;
      if (!target) return;

      const href = (target as HTMLAnchorElement).href || "";
      const text = target.innerText?.trim() || "";

      // Track WhatsApp clicks
      if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        trackEvent({
          event_name: "whatsapp_click",
          properties: { href, label: text },
        });
      }
      // Track Phone Call clicks
      else if (href.startsWith("tel:")) {
        trackEvent({
          event_name: "phone_call_click",
          properties: { phone: href.replace("tel:", ""), label: text },
        });
      }
      // Track Plan My Wedding / Contact CTA clicks
      else if (
        text.toLowerCase().includes("plan my wedding") ||
        text.toLowerCase().includes("plan my event")
      ) {
        trackEvent({
          event_name: "cta_plan_wedding_click",
          properties: { href, label: text },
        });
      }
      // Track custom tagged elements
      const customEvent = target.getAttribute("data-analytics-event");
      if (customEvent) {
        trackEvent({
          event_name: customEvent,
          properties: { label: text, href },
        });
      }
    };

    document.addEventListener("click", handleDocumentClick, { passive: true });
    return () => document.removeEventListener("click", handleDocumentClick);
  }, []);

  return null;
}
