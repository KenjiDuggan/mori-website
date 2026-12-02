/**
 * Provider-agnostic analytics. Wire a provider (Plausible / Vercel Analytics)
 * in Phase 2 by implementing `send`. Never put personal data in props.
 */
export type CorporateEvent =
  | "project_inquiry_click"
  | "contact_form_submit"
  | "service_page_view"
  | "portfolio_engage";

export type ExperienceEvent =
  | "experience_enter"
  | "experience_clearing_interact"
  | "experience_complete"
  | "experience_return_to_site"
  | "experience_project_inquiry_click";

export type AnalyticsEvent = CorporateEvent | ExperienceEvent;
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
  }
}

export function track(event: AnalyticsEvent, props?: Props) {
  if (typeof window === "undefined") return;
  window.plausible?.(event, props ? { props } : undefined);
  if (process.env.NODE_ENV === "development") {
    console.debug("[analytics]", event, props ?? {});
  }
}
