import { imageUrl } from "@/lib/image";

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  caption: string;
};

const base =
  "ultra realistic luxury beauty spa interior in Johannesburg, warm ambient lighting, soft shadows, premium materials, beige stone, dark wood, brushed brass details, editorial photography, 35mm film look, shallow depth of field, high detail, no people";

export const heroImage = imageUrl(
  `${base}, cinematic wide shot, reception desk with floral arrangement, serene atmosphere, minimal and elegant`,
  "landscape_16_9",
);

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: imageUrl(`${base}, treatment room, linen bed, folded towels, candle glow`, "portrait_16_9"),
    alt: "Luxury treatment room",
    caption: "Quiet spaces, designed for exhale.",
  },
  {
    id: "g2",
    src: imageUrl(`${base}, close-up skincare bottles on stone tray, soft highlights`, "portrait_4_3"),
    alt: "Skincare products on tray",
    caption: "Ritual-grade essentials.",
  },
  {
    id: "g3",
    src: imageUrl(`${base}, massage oil bottle, hands towel, warm light, macro`, "portrait_4_3"),
    alt: "Massage ritual detail",
    caption: "Slow, deliberate care.",
  },
  {
    id: "g4",
    src: imageUrl(`${base}, corridor with arched doorway, soft floor lighting`, "landscape_4_3"),
    alt: "Spa corridor",
    caption: "A gentle journey through calm.",
  },
  {
    id: "g5",
    src: imageUrl(`${base}, manicure station, neutral palette, brass accents`, "landscape_4_3"),
    alt: "Beauty station",
    caption: "Precision with a soft touch.",
  },
  {
    id: "g6",
    src: imageUrl(`${base}, close-up folded towels and robe, premium fabric texture`, "portrait_4_3"),
    alt: "Towels and robe",
    caption: "Comfort is curated.",
  },
  {
    id: "g7",
    src: imageUrl(`${base}, facial room, mirror glow, clean minimal surfaces`, "landscape_16_9"),
    alt: "Facial treatment setting",
    caption: "Glow, without noise.",
  },
  {
    id: "g8",
    src: imageUrl(`${base}, lounge area, plush seating, soft daylight, calm`, "landscape_16_9"),
    alt: "Spa lounge",
    caption: "Arrive early. Stay longer.",
  },
  {
    id: "g9",
    src: imageUrl(`${base}, macro of candle flame and brass holder, bokeh`, "square_hd"),
    alt: "Candle glow detail",
    caption: "Warmth in the details.",
  },
  {
    id: "g10",
    src: imageUrl(`${base}, tiled basin, water ripple, soft reflections`, "portrait_16_9"),
    alt: "Water ritual detail",
    caption: "Reset begins here.",
  },
  {
    id: "g11",
    src: imageUrl(`${base}, fresh botanicals on linen, editorial still life`, "portrait_4_3"),
    alt: "Botanical still life",
    caption: "Nature, refined.",
  },
  {
    id: "g12",
    src: imageUrl(`${base}, spa reception with signage, elegant minimal`, "landscape_4_3"),
    alt: "Spa reception",
    caption: "Welcome to Jannah.",
  },
];

