// Para agregar un mod: crea src/content/mods/<id>_es.md y <id>_en.md,
// y añade aquí su id con su color y su imagen de portada.
const files = import.meta.glob("../content/mods/*.md", { eager: true, import: "default" });

const looks = [
  { id: "omedweller", color: "#a8101c", cover: "omedweller_gallery1", focus: "62% 30%" },
  { id: "playerclone", color: "#0b7570", cover: "playerclone", focus: "36% 30%" },
  { id: "silentmask", color: "#7d4214", cover: "silentmask_gallery1", focus: "42% 40%", light: 1.9 },
  { id: "tungtungdweller", color: "#2c4796", cover: "tungtungdweller_gallery2", focus: "56% 30%" },
  { id: "cursedvillager", color: "#4a6a1c", cover: "cursedvillager_gallery1", focus: "52% 30%" },
];

const load = (lang) =>
  looks.map((l) => ({ ...l, cover: `/img/mods/${l.cover}.webp`, ...files[`../content/mods/${l.id}_${lang}.md`] }));

export const mods = { es: load("es"), en: load("en") };
