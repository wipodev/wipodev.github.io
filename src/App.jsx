import { useEffect, useState } from "preact/hooks";
import { mods } from "./data/mods.js";
import { apps } from "./data/apps.js";
import { links, ui } from "./data/ui.js";
import { href, parse } from "./routes.js";
import { Art } from "./Art.jsx";

export function App({ path }) {
  const { lang, page, id, rest } = parse(path);
  const t = ui[lang];
  const props = { t, lang, list: mods[lang] };
  const [otherLang, otherName] = t.other;
  return (
    <>
      <a class="skip" href="#main">{t.skip}</a>
      <header class="top">
        <a class="logo" href={href(lang, "/")}>
          <img src="/img/avatar.webp" alt="" width="40" height="40" />
          Wipodev
        </a>
        <nav>
          {["mods", "apps", "contact"].map((p) => (
            <a href={href(lang, `/${p}/`)} aria-current={page === p ? "page" : undefined}>{t.nav[p]}</a>
          ))}
          <a class="lang" href={href(otherLang, rest)} lang={otherLang} aria-label={otherName}>{otherLang.toUpperCase()}</a>
        </nav>
      </header>
      <main id="main">
        {page === "home" && (
          <>
            <Hero {...props} />
            <Mods {...props} />
            <Apps {...props} />
          </>
        )}
        {page === "mods" && <Mods {...props} full />}
        {page === "apps" && <Apps {...props} full />}
        {page === "mod" && <Mod {...props} mod={props.list.find((m) => m.id === id)} />}
        {page === "404" && (
          <section class="band lost">
            <h1>{t.lost.title}</h1>
            <p>{t.lost.text}</p>
            <a class="btn" href={href(lang, "/")}>{t.lost.back}</a>
          </section>
        )}
        {page !== "404" && <Contact t={t} full={page === "contact"} />}
      </main>
      <footer class="band">
        <p>© {new Date().getFullYear()} Wipodev. {t.rights}</p>
        <p>{t.legal}</p>
      </footer>
    </>
  );
}

function Hero({ t, lang, list }) {
  const [on, setOn] = useState(0);
  const [ready, setReady] = useState(false); // las demás portadas cargan después de la primera
  const mod = list[on];

  useEffect(() => {
    setReady(true);
    // Teclas 1-4, como en el juego.
    const key = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (list[e.key - 1]) setOn(e.key - 1);
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);

  return (
    <section class="hero" style={{ "--c": mod.color }}>
      <div class="scene" aria-hidden="true">
        {list.map((m, i) => (
          (i === 0 || ready) && (
            <img key={m.id} class={i === on ? "on" : ""} src={m.cover} alt="" style={{ objectPosition: m.focus, filter: m.light && `brightness(${m.light})` }} />
          )
        ))}
      </div>
      <div class="say">
        <h1>{t.hero.title}</h1>
        <p>{t.hero.text}</p>
      </div>
      <div class="pick">
        <div class="now" aria-live="polite">
          <h2>{mod.title}</h2>
          <p>{mod.description}</p>
        </div>
        <div class="row">
          <div class="hotbar" role="group" aria-label={t.hero.pick}>
            {list.map((m, i) => (
              <button type="button" aria-pressed={i === on} aria-label={m.title} onClick={() => setOn(i)}>
                <img src={m.image} style={{ filter: m.light && `brightness(${m.light})` }} alt="" width="56" height="56" />
              </button>
            ))}
          </div>
          <a class="btn" href={href(lang, `/mod/${mod.id}/`)}>{t.hero.open}</a>
        </div>
      </div>
    </section>
  );
}

const Card = ({ mod, lang, H = "h3" }) => (
  <a class="card" href={href(lang, `/mod/${mod.id}/`)} style={{ "--c": mod.color }}>
    <img src={mod.image} style={{ filter: mod.light && `brightness(${mod.light})` }} alt="" loading="lazy" width="800" height="450" />
    <div>
      <H>{mod.title}</H>
      <p>{mod.description}</p>
      <small>Minecraft {mod.versions.join(", ")}</small>
    </div>
  </a>
);

function Mods({ t, lang, list, full }) {
  const [version, setVersion] = useState("");
  const versions = [...new Set(list.flatMap((m) => m.versions))];
  const shown = list.filter((m) => !version || m.versions.includes(version));
  const H = full ? "h1" : "h2";
  return (
    <section class={`band ${full ? "first" : ""}`}>
      <H>{t.mods.title}</H>
      <p class="lead">{t.mods.text}</p>
      {full && (
        <div class="filter" role="group" aria-label={t.mods.filter}>
          {["", ...versions].map((v) => (
            <button type="button" aria-pressed={v === version} onClick={() => setVersion(v)}>{v || t.mods.all}</button>
          ))}
        </div>
      )}
      <div class="cards">
        {shown.map((m) => <Card key={m.id} mod={m} lang={lang} H={full ? "h2" : "h3"} />)}
      </div>
    </section>
  );
}

function Apps({ t, lang, full }) {
  const H = full ? "h1" : "h2";
  const H2 = full ? "h2" : "h3";
  return (
    <section class={`band apps ${full ? "first" : ""}`}>
      <H>{t.apps.title}</H>
      <p class="lead">{t.apps.text}</p>
      <div class="trio">
        {apps.map((a) => (
          <article>
            {a.image ? <img src={a.image} alt={a[lang].title} loading="lazy" /> : <Art name={a.art} />}
            <H2>{a[lang].title}</H2>
            <p>{a[lang].text}</p>
            <small>{a.stack.join(" + ")}</small>
            {a.link && <a href={a.link}>{t.apps.open}</a>}
          </article>
        ))}
      </div>
      {apps.some((a) => !a.image) && <p class="note">{t.apps.note}</p>}
    </section>
  );
}

function Contact({ t, full }) {
  const H = full ? "h1" : "h2";
  return (
    <section class={`band contact ${full ? "first" : ""}`}>
      <div>
        <H>{t.contact.title}</H>
        <p class="lead">{t.contact.text}</p>
      </div>
      <ul>
        {Object.entries(links).map(([k, url]) => (
          <li>
            <a href={url} target="_blank" rel="noopener">
              <b>{{ discord: "Discord", telegram: "Telegram", github: "GitHub" }[k]}</b>
              <span>{t.contact[k]}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Mod({ t, lang, list, mod }) {
  const needs = mod.html.includes("Geckolib") ? "Forge + Geckolib" : "Forge";
  return (
    <article class="mod" style={{ "--c": mod.color }}>
      <header class="cover">
        <img src={mod.cover} alt="" style={{ objectPosition: mod.focus, filter: mod.light && `brightness(${mod.light})` }} />
        <div>
          <a class="back" href={href(lang, "/mods/")}>← {t.mod.back}</a>
          <h1>{mod.title}</h1>
          <p>{mod.description}</p>
        </div>
      </header>
      <div class="band body">
        <aside>
          <dl>
            <div><dt>{t.mod.version}</dt><dd>{mod.versions.join(", ")}</dd></div>
            <div><dt>{t.mod.loader}</dt><dd>{needs}</dd></div>
            <div><dt>{t.mod.status}</dt><dd>{mod.status}</dd></div>
          </dl>
          <a class="btn" href={mod.link} target="_blank" rel="noopener">{t.mod.get}</a>
        </aside>
        <div class="prose" dangerouslySetInnerHTML={{ __html: mod.html }} />
      </div>
      <section class="band more">
        <h2>{t.mod.more}</h2>
        <div class="cards three">
          {list.filter((m) => m !== mod).map((m) => <Card mod={m} lang={lang} />)}
        </div>
      </section>
    </article>
  );
}
