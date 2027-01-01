import { defineConfig } from "vite";
import preact from "@preact/preset-vite";
import matter from "gray-matter";
import { Marked } from "marked";

const marked = new Marked({
  renderer: {
    // Las líneas "---" del Markdown sobran: los títulos ya separan las secciones.
    hr: () => "",
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens).replace(/^[^\p{L}\p{N}¿¡<]+/u, "");
      return `<h${depth}>${text}</h${depth}>`;
    },
    image: ({ href, text }) => `<img src="${href}" alt="${text}" loading="lazy">`,
  },
  hooks: {
    postprocess: (html) =>
      html.replace(/<table>/g, '<div class="scroll"><table>').replace(/<\/table>/g, "</table></div>"),
  },
});

// Convierte cada .md en { ...datos, html } al compilar.
const markdown = {
  name: "markdown",
  enforce: "pre",
  transform(src, id) {
    if (!id.endsWith(".md")) return;
    const { data, content } = matter(src);
    return { code: `export default ${JSON.stringify({ ...data, html: marked.parse(content) })}`, map: null };
  },
};

export default defineConfig({
  appType: "mpa",
  plugins: [
    markdown,
    preact(),
    {
      // En desarrollo todas las rutas usan el mismo index.html.
      name: "dev-routes",
      configureServer(server) {
        server.middlewares.use((req, _res, next) => {
          if (/^\/(en\/)?((mods|apps|contact)\/?|mod\/[\w-]+\/?)?(\?.*)?$/.test(req.url)) req.url = "/index.html";
          next();
        });
      },
    },
  ],
});
