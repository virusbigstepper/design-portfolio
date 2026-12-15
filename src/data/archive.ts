/**
 * Visual Archive artwork data.
 *
 * `ratio` is each file's true native aspect ratio (width / height), measured
 * from the source files. It drives both the homepage composition and the
 * lightbox sizing so artwork is never cropped or distorted.
 *
 * `title` / `type` / `year` are the metadata shown in the lightbox.
 */

export interface Artwork {
  src: string;
  alt: string;
  /** width / height */
  ratio: number;
  title: string;
  type: string;
  year?: string;
}

const SQUARE = 1;
const A_SERIES = 2480 / 3508;

/** The six pieces featured on the homepage, in composition order. */
export const featuredArchive: Artwork[] = [
  {
    src: "/images/visual-archive/click-that.png",
    alt: "Specimen 061 — bird artwork",
    ratio: SQUARE,
    title: "Specimen 061",
    type: "Editorial / Print",
    year: "2025",
  },
  {
    src: "/images/visual-archive/frank.png",
    alt: "Frank Ocean — She's working at the pyramids tonight",
    ratio: A_SERIES,
    title: "Working At The Pyramids",
    type: "Poster / Music",
    year: "2024",
  },
  {
    src: "/images/visual-archive/VagabondPoster.png",
    alt: "Vagabond / Musashi poster",
    ratio: A_SERIES,
    title: "Vagabond",
    type: "Poster / Film",
    year: "2025",
  },
  {
    src: "/images/visual-archive/teleport.jpg",
    alt: "Teleport — experimental poster",
    ratio: A_SERIES,
    title: "Teleport",
    type: "Experimental / Print",
    year: "2025",
  },
  {
    src: "/images/visual-archive/jb-2.png",
    alt: "JB-2 — graphic design piece",
    ratio: SQUARE,
    title: "JB-2",
    type: "Cover / Music",
    year: "2025",
  },
  {
    src: "/images/visual-archive/B2-Cover.png",
    alt: "B2 Cover — album artwork",
    ratio: SQUARE,
    title: "B2",
    type: "Cover / Music",
    year: "2024",
  },
];

/**
 * The homepage composition.
 *
 * Same six pieces as the featured selection, except the opening tile: the Hash
 * Define poster takes the first slot on the landing page, so the grid opens on
 * it. The archive index and the selected-work picks keep their own order, which
 * is why this is a separate list rather than an edit to `featuredArchive`.
 *
 * The poster's native ratio is the same A-series ratio as the other portrait
 * pieces, so it sits in the band on identical terms: no crop, same height.
 */
export const homepageArchive: Artwork[] = [
  {
    src: "/images/archive/w1600/poster-define.webp",
    alt: "Hash Define — Define poster",
    ratio: A_SERIES,
    title: "Define",
    type: "Poster",
  },
  ...featuredArchive.slice(1),
];

/**
 * The complete archive, reached through "explore".
 * The featured six come first, followed by the rest of the collection.
 */
export const fullArchive: Artwork[] = [
  ...featuredArchive,
  {
    src: "/images/visual-archive/Kombucha-Ad.png",
    alt: "Kombucha advertisement",
    ratio: SQUARE,
    title: "Kombucha",
    type: "Advertising / Commercial",
    year: "2024",
  },
  {
    src: "/images/visual-archive/more-chaos.png",
    alt: "More chaos — experimental graphic",
    ratio: SQUARE,
    title: "More Chaos",
    type: "Experimental / Graphic",
    year: "2025",
  },
  {
    src: "/images/visual-archive/2hollis.png",
    alt: "2hollis — dark portrait design",
    ratio: SQUARE,
    title: "2hollis",
    type: "Cover / Music",
    year: "2025",
  },
  {
    src: "/images/visual-archive/donda-2.png",
    alt: "Donda 2 — album cover design",
    ratio: SQUARE,
    title: "Donda 2",
    type: "Cover / Music",
    year: "2024",
  },
  {
    src: "/images/visual-archive/i-am-music-2.png",
    alt: "I Am Music — cover design",
    ratio: SQUARE,
    title: "I Am Music",
    type: "Cover / Music",
    year: "2025",
  },
  {
    src: "/images/visual-archive/inro-beneath.png",
    alt: "Introducing Flucky — esports graphic",
    ratio: SQUARE,
    title: "Beneath",
    type: "Graphic / Sport",
    year: "2024",
  },
];

/** Gravity carousel slides, used by the homepage preview and the project route. */
export interface CarouselSlide {
  src: string;
  alt: string;
}

/** All slides are 1080x1350 (4:5). */
export const carouselSlides: CarouselSlide[] = [
  { src: "/images/gravity-carousels/c1-1.png", alt: "Gravity carousel — founders are lying, slide 1" },
  { src: "/images/gravity-carousels/c2-1.png", alt: "Gravity carousel — faking productivity, slide 1" },
  { src: "/images/gravity-carousels/c3-1.png", alt: "Gravity carousel — AI works, slide 1" },
  { src: "/images/gravity-carousels/c1-2.png", alt: "Gravity carousel — founders are lying, slide 2" },
  { src: "/images/gravity-carousels/c2-2.png", alt: "Gravity carousel — faking productivity, slide 2" },
  { src: "/images/gravity-carousels/c3-2.png", alt: "Gravity carousel — AI works, slide 2" },
];

export const CAROUSEL_RATIO = 1080 / 1350;

/**
 * Gravity carousels, grouped into sets.
 *
 * Each set is one social carousel post; slides are ordered exactly as authored
 * (`carousel-1` covers 10 slides, `carousel-2` and `carousel-3` cover 6 each —
 * source: `assets/gravity-carousels/carousel-{1,2,3}`). Titles are short and
 * neutral, taken from each set's own opening line rather than invented copy.
 */
export interface CarouselSet {
  id: string;
  /** Short, neutral title derived from the set's own hook line. */
  title: string;
  /** A line quoted from the carousel itself, shown in the set picker. */
  hook: string;
  slides: CarouselSlide[];
}

export const carouselSets: CarouselSet[] = [
  {
    id: "founders-lying",
    title: "founders are lying to themselves",
    hook: "\u201cIf your mom can\u2019t use it in 10 seconds, it\u2019s not her problem. It\u2019s your design.\u201d",
    slides: Array.from({ length: 10 }, (_, i) => ({
      src: `/images/gravity-carousels/c1-${i + 1}.png`,
      alt: `Gravity carousel — founders are lying, slide ${i + 1} of 10`,
    })),
  },
  {
    id: "faking-productivity",
    title: "everyone is faking productivity",
    hook: "\u201cAnswering emails at 11PM is not dedication.\u201d",
    slides: Array.from({ length: 6 }, (_, i) => ({
      src: `/images/gravity-carousels/c2-${i + 1}.png`,
      alt: `Gravity carousel — faking productivity, slide ${i + 1} of 6`,
    })),
  },
  {
    id: "ai-works",
    title: "you'll never understand how AI works",
    hook: "\u201cThe engineers who built it can\u2019t fully explain it either.\u201d",
    slides: Array.from({ length: 6 }, (_, i) => ({
      src: `/images/gravity-carousels/c3-${i + 1}.png`,
      alt: `Gravity carousel — AI works, slide ${i + 1} of 6`,
    })),
  },
];
