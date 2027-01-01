import { mods } from "./data/mods.js";
import { ui } from "./data/ui.js";


/** "/en/mod/omedweller/" → { lang: "en", page: "mod", id: "omedweller", rest: "/mod/omedweller/" } */
export function parse(path) {
  const parts = path.split("/").filter(Boolean);
  const lang = parts[0] === "en" ? parts.shift() : "es";
  const [page = "home", id] = parts;
  const ok =
    page === "mod"
      ? parts.length === 2 && mods[lang].some((m) => m.id === id)
      : parts.length < 2 && ["home", "mods", "apps", "contact"].includes(page);
  return { lang, page: ok ? page : "404", id, rest: ok && parts.length ? `/${parts.join("/")}/` : "/" };
}

export const href = (lang, path) => (lang === "en" ? `/en${path}` : path);

export const allPaths = ["es", "en"].flatMap((lang) =>
  ["/", "/mods/", "/apps/", "/contact/", ...mods[lang].map((m) => `/mod/${m.id}/`)].map((p) => href(lang, p)),
);

export function meta(path) {
  const { lang, page, id, rest } = parse(path);
  const t = ui[lang];
  const mod = page === "mod" && mods[lang].find((m) => m.id === id);
  const [title, description] = mod ? [`${mod.title} · Wipodev`, mod.description] : t.meta[page];
  return { lang, page, title, description, rest, image: mod ? mod.image : "/img/social.jpg" };
}
