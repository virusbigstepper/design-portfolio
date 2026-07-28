export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  route: string;
  /** Path to preview image, or null for placeholder */
  previewImage: string | null;
  /** For multi-image previews (e.g., visual archive, carousels) */
  previewImages?: string[];
  /** Whether this project has real assets or needs a placeholder */
  hasAssets: boolean;
  /** Visual size weight: "primary" | "secondary" | "compact" */
  weight: "primary" | "secondary" | "compact";
}

export const projects: Project[] = [
  {
    id: "gravity-product",
    number: "01",
    title: "gravity\nproduct",
    category: "Product Design / UI UX",
    description:
      "Designing and improving the experience of building and managing AI agents.",
    route: "/work/gravity-product",
    previewImage: null,
    hasAssets: false,
    weight: "primary",
  },
  {
    id: "gravity-identity",
    number: "02",
    title: "gravity\nidentity",
    category: "Brand Identity",
    description: "Brand identity and logo design for Gravity.",
    route: "/work/gravity-identity",
    previewImage: null,
    hasAssets: false,
    weight: "secondary",
  },
  {
    id: "visual-archive",
    number: "03",
    title: "visual\narchive",
    category: "Graphic Design / Visual",
    description:
      "A collection of graphics, headers, covers, posters and more.",
    route: "/archive",
    previewImage: null,
    previewImages: [
      "/images/visual-archive/Kombucha-Ad.png",
      "/images/visual-archive/more-chaos.png",
      "/images/visual-archive/2hollis.png",
      "/images/visual-archive/B2-Cover.png",
      "/images/visual-archive/donda-2.png",
      "/images/visual-archive/i-am-music-2.png",
      "/images/visual-archive/click-that.png",
      "/images/visual-archive/inro-beneath.png",
    ],
    hasAssets: true,
    weight: "compact",
  },
  {
    id: "gravity-carousels",
    number: "04",
    title: "gravity\ncarousels",
    category: "Graphic Design / Social",
    description: "Social media carousels designed for Gravity.",
    route: "/work/gravity-carousels",
    previewImage: null,
    previewImages: [
      "/images/gravity-carousels/c1-1.png",
      "/images/gravity-carousels/c1-2.png",
      "/images/gravity-carousels/c2-1.png",
      "/images/gravity-carousels/c2-2.png",
      "/images/gravity-carousels/c3-1.png",
      "/images/gravity-carousels/c3-2.png",
    ],
    hasAssets: true,
    weight: "compact",
  },
];

export const workCategories = [
  { number: "01", label: "Product Design" },
  { number: "02", label: "Branding" },
  { number: "03", label: "Graphic Design" },
  { number: "04", label: "Experiments" },
];
