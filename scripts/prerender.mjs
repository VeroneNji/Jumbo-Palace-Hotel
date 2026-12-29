// ---------------------------------------------------------------------------
// Prerender script.
// Runs after `vite build` (client) and `vite build --ssr` (server bundle).
// It writes a static HTML file for every public route and a real 404.html, so
// crawlers and no-JS visitors get full content and Netlify returns true 404s.
// It also writes sitemap.xml from the same route list.
// ---------------------------------------------------------------------------
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(fileURLToPath(new URL(".", import.meta.url)), "..");
const distDir = path.join(root, "dist");
const ssrEntry = path.join(root, "dist-ssr", "entry-server.js");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(ssrEntry)) {
  throw new Error(`SSR bundle not found at ${ssrEntry}. Run the SSR build first.`);
}
if (!fs.existsSync(templatePath)) {
  throw new Error(`Client build not found at ${templatePath}. Run the client build first.`);
}

const { render, ROUTE_META, PRERENDER_PATHS, SITE_URL } = await import(
  pathToFileURL(ssrEntry).href
);

const template = fs.readFileSync(templatePath, "utf8");

const escapeHtml = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Absolute URL for a route path (with a trailing slash for the home page). */
const absoluteUrl = (routePath) =>
  routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;

/** Replace a single meta tag's content attribute (matched by name/property). */
function setMeta(html, attr, key, content) {
  const pattern = new RegExp(`(<meta ${attr}="${key}"[^>]*content=")[^"]*(")`);
  if (pattern.test(html)) return html.replace(pattern, `$1${escapeHtml(content)}$2`);
  return html.replace(
    "</head>",
    `    <meta ${attr}="${key}" content="${escapeHtml(content)}" />\n  </head>`
  );
}

function buildPage(routePath, pageHtml) {
  const meta = ROUTE_META[routePath];
  const title = meta?.title.en ?? ROUTE_META["/"].title.en;
  const description = meta?.description.en ?? ROUTE_META["/"].description.en;
  const url = absoluteUrl(routePath);

  let html = template;

  // Inject the rendered app.
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${pageHtml}</div>`
  );

  // Per-route title, description and canonical.
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = setMeta(html, "name", "description", description);
  html = html.replace(
    /(<link rel="canonical" href=")[^"]*(")/,
    `$1${url}$2`
  );

  // Open Graph + Twitter.
  html = setMeta(html, "property", "og:title", title);
  html = setMeta(html, "property", "og:description", description);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "name", "twitter:title", title);
  html = setMeta(html, "name", "twitter:description", description);

  return html;
}

function writePage(routePath, html) {
  if (routePath === "/") {
    fs.writeFileSync(path.join(distDir, "index.html"), html);
    return;
  }
  const dir = path.join(distDir, routePath.replace(/^\//, ""));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

// Prerender every public route.
for (const routePath of PRERENDER_PATHS) {
  const pageHtml = render(routePath);
  writePage(routePath, buildPage(routePath, pageHtml));
  console.log(`prerendered ${routePath}`);
}

// Real 404 page (served by Netlify for unknown paths).
fs.writeFileSync(path.join(distDir, "404.html"), buildPage("/404", render("/404")));
console.log("prerendered /404.html");

// sitemap.xml from the same route list.
const today = new Date().toISOString().slice(0, 10);
const urls = PRERENDER_PATHS.map(
  (routePath) =>
    `  <url>\n    <loc>${absoluteUrl(routePath)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`
).join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
console.log("wrote sitemap.xml");
