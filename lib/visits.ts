/**
 * Visitor counting with Vercel Web Analytics: page views only, no cookies.
 * The free plan has no form events, so a sent enquiry is counted as a view of
 * a "sent" page. Nothing the visitor typed is included.
 */
type Visit = { route: string; path: string };

declare global {
  interface Window {
    va?: (event: string, data?: unknown) => void;
  }
}

export function countEnquiry(form: "contact" | "demo") {
  const path = form === "contact" ? "/contact/sent" : "/privexa/demo/sent";
  const visit: Visit = { route: path, path };
  window.va?.("pageview", visit);
}
