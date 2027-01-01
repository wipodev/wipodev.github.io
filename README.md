# wipodev.com

Portafolio de mods de Minecraft y apps, en español e inglés. Hecho con [Preact](https://preactjs.com/) y [Vite](https://vite.dev/).

```bash
npm install
npm run dev       # desarrollo
npm run build     # genera dist/ con un HTML por página
npm run preview   # prueba dist/
npm run deploy    # compila y publica en la rama gh-pages
```

## Editar el contenido

- **Textos y enlaces de contacto:** `src/data/ui.js`
- **Apps:** `src/data/apps.js` (imágenes en `public/img/apps/`, proporción 8:5)
- **Mods:** crea `src/content/mods/<id>_es.md` y `<id>_en.md` (guía en `plantilla_mod.md`), pon las imágenes en `public/img/mods/` y añade el id en `src/data/mods.js`
- **Diseño:** `src/style.css`
