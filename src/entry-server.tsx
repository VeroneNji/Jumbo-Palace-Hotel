import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

/**
 * Build-time entry used by scripts/prerender.mjs.
 * Renders a route to static HTML so crawlers and no-JS visitors see the content.
 */
export function render(url: string): string {
  return renderToString(
    <StrictMode>
      <MemoryRouter initialEntries={[url]}>
        <App />
      </MemoryRouter>
    </StrictMode>
  );
}

// Re-exported so the prerender script uses the exact same route list and meta.
export { ROUTE_META, PRERENDER_PATHS } from "./config/seo";
export { SITE_URL, SITE_NAME } from "./config/site";
