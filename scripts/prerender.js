// Genera un HTML completo por ruta (buscadores y vista previa al compartir).
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { allPaths, meta, render } from "../.ssr/server.js";

const SITE = "https://wipodev.com";
const template = await readFile("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function page(path) {
  const m = meta(path);
  const title = esc(m.title);
  const desc = esc(m.description);
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${desc}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${desc}" />`,
    `<meta property="og:image" content="${SITE}${m.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(m.page === "404"
      ? [`<meta name="robots" content="noindex" />`]
      : [
          `<link rel="canonical" href="${SITE}${path}" />`,
          `<link rel="alternate" hreflang="es" href="${SITE}${m.rest}" />`,
          `<link rel="alternate" hreflang="en" href="${SITE}/en${m.rest}" />`,
        ]),
  ].join("\n    ");
  return template
    .replace('lang="es"', `lang="${m.lang}"`)
    .replace("<!--head-->", () => head)
    .replace("<!--app-->", () => render(path));
}

for (const path of allPaths) {
  await mkdir(`dist${path}`, { recursive: true });
  await writeFile(`dist${path}index.html`, page(path));
}
await writeFile("dist/404.html", page("/404/"));
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allPaths
    .map((p) => `<url><loc>${SITE}${p}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
await rm(".ssr", { recursive: true });
console.log(`${allPaths.length} páginas generadas`);
