// Single content data file. Every fact and label lives here; components
// import from here and never hard-code phone, hours, or addresses.

export const PHONE_DISPLAY = "+91\u00a097316\u00a070742";
export const PHONE_TEL = "tel:+919731670742";
export const PHONE_E164 = "+919731670742";
export const WA_BASE = "https://wa.me/919731670742?text=";

export const HOURS_SHORT = "7 AM–9 PM";
export const HOURS_NOTE = "WhatsApp anytime; replies 7 AM–9 PM";
export const HERO_HOURS = "Open 7 AM–9 PM, every day · WhatsApp anytime";

export const OWNER = "Jay";
export const SINCE_YEAR = 1980;
export const ADDRESS =
  "#21, Gauthamapuram, Near Football Ground, R H A Penchine Line, Ulsoor, Bangalore-560008, Karnataka";
export const AREA_SHORT = "Ulsoor, Bangalore 560008";
export const AREA_NOTE =
  "We work across Bangalore, and Jay and his crews can coordinate and travel to other cities such as Hyderabad or Chennai for work when needed.";
export const LANDMARK = "Near Football Ground, Ulsoor";
export const LAT = 12.972696;
export const LNG = 77.626606;
export const MAP_URL = "https://www.google.com/maps/dir/?api=1&destination=12.972696,77.626606";
export const JUSTDIAL_URL =
  "https://www.justdial.com/Bangalore/St-Marys-Jay-Painters-Home-Repairs-Near-Football-Ground-Ulsoor/080PXX80-XX80-261007120204-I2A4_BZDET";
export const LAST_VERIFIED = "2026-11-07";

export const BRAND_SHORT = "St. Mary’s Painting Works";
export const BRAND_LEGAL = "St. Mary’s Painting Works & Home Repairs";
export const SITE_ORIGIN = "https://stmaryspaintingworks.pages.dev";
export const OG_IMAGE = "/og.jpg";
export const OG_IMAGE_ALT =
  "St. Mary’s Painting Works wordmark with Ulsoor, Bangalore and Since 1980 on navy";

export const HEAD_TITLE = "House painters in Ulsoor, Bangalore | St. Mary’s Painting Works";
export const SITE_DESCRIPTION =
  "Since 1980, painting and home repairs in Ulsoor, Bangalore. Home interiors, patch work, tiling, plumbing, electricals, roof leakage fixing, outside structure work, Deco Paints and Asian and MRF PU polishing. Call or WhatsApp.";
export const THEME_COLOR = "#0B1F3A";

export interface ServiceGroup {
  title: string;
  items: string[];
  typical: string;
  prefill: string;
  cta: string;
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    title: "Home interiors",
    items: [
      "Living rooms",
      "Bedrooms",
      "Walls",
      "Windows",
      "Putty",
      "White wash",
      "Home repairs",
      "Patch work",
      "Tiling",
      "Plumbing",
      "Electricals",
    ],
    typical: "A lived-in flat, repainted room by room",
    prefill: "Hi St. Mary’s Painting Works, I need interior painting in ____.",
    cta: "Ask about interiors",
  },
  {
    title: "Outside and waterproof",
    items: [
      "Exterior walls",
      "Terrace and leakage painting",
      "Roof leakage fixing",
      "Outside structure work",
    ],
    typical: "A house exterior plus a terrace touch-up",
    prefill: "Hi St. Mary’s Painting Works, I need exterior or waterproof painting in ____.",
    cta: "Ask about waterproofing",
  },
  {
    title: "Decorative",
    items: ["3D", "Texture", "Deco finishes", "Spray", "Statue and idol repainting", "Deco Paints"],
    typical: "One feature wall with a new finish",
    prefill: "Hi St. Mary’s Painting Works, I need decorative painting in ____.",
    cta: "Ask about a feature wall",
  },
  {
    title: "Wood, PU and polish",
    items: ["Doors", "Furniture", "PU polish", "Polish", "Asian PU polishing", "MRF PU polishing"],
    typical: "Doors and frames in PU or classic polish",
    prefill: "Hi St. Mary’s Painting Works, I need wood polish work in ____.",
    cta: "Ask about wood polish",
  },
  {
    title: "Buildings and workplaces",
    items: ["Apartments", "Buildings", "Offices"],
    typical: "A crew assigned to one building or floor",
    prefill: "Hi St. Mary’s Painting Works, I need painting for a building in ____.",
    cta: "Ask about a building",
  },
];

export interface GalleryEntry {
  file: string;
  caption?: string;
  alt?: string;
  width: number;
  height: number;
  hero?: boolean;
  featured?: boolean;
  contain?: boolean;
}

export const GALLERY: GalleryEntry[] = [
  {
    file: "painter-patterned-wardrobe.jpg",
    caption: "Painter beside peach-framed wardrobes with patterned panels",
    width: 1152,
    height: 648,
  },
  {
    file: "kitchen-cabinets-window.jpg",
    caption: "Dark lower kitchen cabinets and white cupboards around a window",
    width: 675,
    height: 1200,
  },
  {
    file: "white-wall-mouldings.jpg",
    caption: "White wall mouldings and geometric ceiling lights, with work still in progress",
    width: 675,
    height: 1200,
  },
  {
    file: "patterned-wardrobe-detail.jpg",
    caption: "Patterned wardrobe doors, mirror and overhead cupboards during interior work",
    width: 1200,
    height: 675,
  },
  {
    file: "kitchen-sink-tall-cabinet.jpg",
    caption: "Kitchen sink beside a tall glazed cabinet and white overhead cupboards",
    width: 675,
    height: 1200,
  },
  {
    file: "white-raised-panel.jpg",
    caption: "White panel with raised rectangular moulding",
    width: 1152,
    height: 648,
  },
  {
    file: "hero-finished-exterior.jpg",
    caption:
      "New building exterior structuring and painting with Asian Paints Apex Ultima (Dust Proof), Bangalore",
    width: 750,
    height: 1000,
  },
  {
    file: "cover-anthony.jpg",
    caption: "Jay with another man",
    width: 720,
    height: 1280,
    hero: true,
  },
  {
    file: "local-terrace-painter-01.jpg",
    caption: "Painter on a terrace job",
    width: 864,
    height: 1152,
  },
  {
    file: "local-decorative-finish-01.jpg",
    caption: "Terrace stairs getting a fresh coat",
    width: 864,
    height: 1152,
  },
  {
    file: "local-interior-room-02.jpg",
    caption: "Interior room with decorative ceiling border",
    width: 864,
    height: 1152,
  },
  {
    file: "local-exterior-building-01.jpg",
    caption: "Textured exterior wall (metallic royal)",
    width: 864,
    height: 1152,
  },
  {
    file: "local-interior-hall-01.jpg",
    caption: "Interior hall repaint in progress",
    width: 864,
    height: 1152,
  },
  {
    file: "local-crew-exterior-01.jpg",
    caption: "Third-floor exterior, painter at work",
    width: 750,
    height: 1000,
  },
  {
    file: "local-interior-ceiling-01.jpg",
    caption: "Finished living room with cove lighting",
    width: 864,
    height: 1152,
    featured: true,
  },
  {
    file: "local-wall-finish-01.jpg",
    caption: "Living room with showcase and TV unit",
    width: 864,
    height: 1152,
  },
  {
    file: "local-interior-prep-01.jpg",
    caption: "Masked frames ready for polish",
    width: 864,
    height: 1152,
  },
  {
    file: "jd-finished-apartments-01.jpg",
    caption: "Individual house exterior, near completion",
    width: 900,
    height: 1200,
  },
  {
    file: "jd-white-building-01.jpg",
    alt: "White multi-storey house with dark balcony railings",
    width: 900,
    height: 1200,
    featured: true,
  },
  {
    file: "jd-yellow-exterior-01.jpg",
    caption: "Exterior structuring and painting work, new building",
    width: 750,
    height: 1000,
  },
  {
    file: "jd-commercial-scaffold-01.jpg",
    caption: "Individual duplex house under work",
    width: 900,
    height: 1200,
  },
  { file: "jd-materials-01.jpg", caption: "Paints and rollers on site", width: 900, height: 1200 },
  {
    file: "asian-paints-apcolite.jpg",
    alt: "Asian Paints Apcolite premium emulsion paint tin",
    width: 418,
    height: 484,
    contain: true,
  },
  {
    file: "local-scaffold-painter-01.jpg",
    caption:
      "Painter on a scaffold fixing cracks in structure wall and corners using Dr Fix (Crack Filler)",
    width: 864,
    height: 1152,
    hero: false,
    featured: true,
  },
];

export interface ClipEntry {
  file: string;
  poster: string;
  caption: string;
  width: number;
  height: number;
  seconds: number;
}

export const CLIPS: ClipEntry[] = [
  {
    file: "wall-roller-clip.mp4",
    poster: "wall-roller-poster.jpg",
    caption: "Wall painting beside an interior window",
    width: 576,
    height: 1024,
    seconds: 16,
  },
  {
    file: "cabinet-detail-brushwork-clip.mp4",
    poster: "cabinet-detail-brushwork-poster.jpg",
    caption: "Brushwork on a decorative cabinet panel",
    width: 576,
    height: 1024,
    seconds: 20,
  },
  {
    file: "wardrobe-walkthrough-clip.mp4",
    poster: "wardrobe-walkthrough-poster.jpg",
    caption: "Wardrobe doors, drawers and illuminated shelves",
    width: 576,
    height: 1024,
    seconds: 22,
  },
  {
    file: "ceiling-roller-clip.mp4",
    poster: "ceiling-roller-poster.jpg",
    caption: "Ceiling painting with an extension roller",
    width: 576,
    height: 1024,
    seconds: 16,
  },
  {
    file: "ceiling-painting-clip.mp4",
    poster: "ceiling-painting-poster.jpg",
    caption: "New building, Birla wall care putty being applied",
    width: 480,
    height: 864,
    seconds: 12,
  },
  {
    file: "wood-polish-clip.mp4",
    poster: "wood-polish-poster.jpg",
    caption: "Masking glass before polish, Jay",
    width: 480,
    height: 864,
    seconds: 12,
  },
];

export function waLink(prefill: string): string {
  return WA_BASE + encodeURIComponent(prefill);
}
