import { GALLERY_ITEMS } from "@/data/journey";
import type { GalleryItem } from "@/types";

/* ─────────────────────────────────────────────────────────────
   /Gallery data
   Curated from the verified personal/event photography already
   in the repository. Software-project posters and UI previews
   are intentionally excluded; the original assets stay in place.
   ───────────────────────────────────────────────────────────── */

export type GalleryCategory =
  | "Community"
  | "Events"
  | "Meetups"
  | "Volunteering"
  | "School"
  | "Experiences";

export type PersonalPhoto = Omit<GalleryItem, "span"> & {
  span: NonNullable<GalleryItem["span"]>;
  category: GalleryCategory;
};

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "Community",
  "Events",
  "Meetups",
  "Volunteering",
  "School",
  "Experiences",
];

/* Project-focused images: kept on disk, hidden from the personal gallery. */
const EXCLUDED_SRCS = new Set([
  "/Image/GDG/GDG DevFest AppBuild/GDG DevFest GrooveyAI.png",
  "/Image/GDG/GDG DevFest AppBuild/GDG DevFest AppBuild.png",
  "/Image/GDG/GDG DevFest AppBuild/GDG DevFest Online.png",
  "/Image/GDG/GDG DevFest AppBuild/GDG DevFest Online1.png",
  "/Image/GDG/GDG DevFest AppBuild/GDG DevFest Stitch.png",
  "/Image/Devcon/CORE-AI/app.png",
  "/Image/Gallery/Aws3.jpg",
  "/Image/tech/tech4.png",
  "/Image/tech/STEM7.png",
  "/Image/tech/tech1.png",
  "/Image/tech/STEM1.png",
]);

function categoryFor(item: GalleryItem): GalleryCategory {
  const src = item.src;

  if (src.includes("/Image/Devcon/CORE-AI/")) return "Volunteering";
  if (src.includes("/Image/Gallery/DevconME.jpg")) return "Volunteering";
  if (src.includes("/Image/Devcon/Camp Run/DEvcon2.jpg")) return "Volunteering";
  if (src.includes("/Image/Devcon/%F0%9D%90%8C")) return "Meetups";
  if (src.includes("/Image/Sunlife/")) return "Experiences";
  if (src.includes("/Image/Journey/Intern.png")) return "Experiences";

  switch (item.tag) {
    case "GDG":
    case "Community":
      return "Community";
    case "Events":
      return "Events";
    case "Meetups":
      return "Meetups";
    case "School":
      return "School";
    case "Work":
      return "Experiences";
    default:
      return "Experiences";
  }
}

const CURATED_PHOTOS: PersonalPhoto[] = GALLERY_ITEMS.filter(
  (item) => !EXCLUDED_SRCS.has(item.src),
).map((item) => ({
  ...item,
  span: item.span ?? "normal",
  category: categoryFor(item),
}));

export const PERSONAL_GALLERY: PersonalPhoto[] = [
  ...CURATED_PHOTOS,
  {
    src: "/Image/Hero/grad.png",
    alt: "John Renz Bandianon in graduation attire",
    caption: "Graduation day",
    note: "BSIT · STI College San Jose del Monte",
    tag: "School",
    span: "tall",
    category: "School",
  },
  {
    src: "/Image/Journey/ME.jpg",
    alt: "STI College students with lanyards in a hallway",
    caption: "Hallway between classes",
    note: "STI College San Jose del Monte, Bulacan",
    tag: "School",
    span: "normal",
    category: "School",
  },
];
