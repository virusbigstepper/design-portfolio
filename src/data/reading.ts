/**
 * Reading / learning lists for /read/design-books.
 *
 * TODO(nilesh): replace the placeholder books with your real list.
 * `note` is optional - one line on why it stuck with you, in your words.
 */
export type BookEntry = {
  title: string;
  author: string;
  note?: string;
  /** Cover art in /public/images/reading/ */
  image?: string;
};

export type CourseEntry = {
  title: string;
  instructor: string;
  platform?: string;
  image?: string;
};

export const books: BookEntry[] = [
  {
    title: "Change by Design",
    author: "Tim Brown",
    image: "/images/reading/change-by-design.jpg",
  },
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    image: "/images/reading/the-design-of-everyday-things.jpg",
  },
  {
    title: "Universal Principles of Design",
    author: "William Lidwell, Kritina Holden & Jill Butler",
    image: "/images/reading/universal-principles-of-design.jpg",
  },
];

export const courses: CourseEntry[] = [
  { title: "Design Principles", instructor: "Joe Natoli" },
];

/**
 * Process steps for /make/process.
 *
 * TODO(nilesh): rewrite each step in your own words. Titles and text below
 * are placeholders marking where your content goes.
 */
export type ProcessStep = {
  id: string;
  title: string;
  text: string;
};

// DRAFT copy for Nilesh to rewrite in his own words (titles + text).
export const processSteps: ProcessStep[] = [
  {
    id: "01",
    title: "sit with the brief",
    text: "before i open figma i figure out what this actually needs to say, and who has to get it in the first three seconds.",
  },
  {
    id: "02",
    title: "explore in the open",
    text: "type, grids, references, ugly first versions. most of it gets deleted. the good ten percent survives and gets refined.",
  },
  {
    id: "03",
    title: "the mom test",
    text: "it's done when someone who doesn't care about design gets it without me explaining anything.",
  },
];
