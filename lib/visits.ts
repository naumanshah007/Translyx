/**
 * Visitor counting with Vercel Web Analytics: page views only, no cookies.
 * The free plan has no form events, so a sent enquiry is counted as a view of
 * a "sent" page. Nothing the visitor typed is included.
 *
 * The address is swapped once, in the beforeSend step in VisitCounter. Passing
 * a path to Vercel's script directly would make it stick to every later page.
 */
declare global {
  interface Window {
    va?: (event: string, data?: unknown) => void;
    countAs?: string;
  }
}

export function countEnquiry(form: "contact" | "demo") {
  if (!window.va) return;
  window.countAs = form === "contact" ? "/contact/sent" : "/privexa/demo/sent";
  window.va("pageview", {});
}
