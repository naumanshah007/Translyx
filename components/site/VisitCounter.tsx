/**
 * Loads Vercel Web Analytics on the live site only. Page addresses are sent
 * without anything after the "?", so links can never leak personal details.
 */
const setup = `window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
window.va("beforeSend",function(e){var to=window.countAs;window.countAs=undefined;return Object.assign({},e,{url:to?location.origin+to:e.url.split(/[?#]/)[0]})});`;

export function VisitCounter() {
  if (process.env.VERCEL_ENV !== "production") return null;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: setup }} />
      <script defer src="/_vercel/insights/script.js" />
    </>
  );
}
