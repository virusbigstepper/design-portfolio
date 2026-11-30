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
};

export type CourseEntry = {
  title: string;
  instructor: string;
  platform?: string;
};

export const books: BookEntry[] = [
  { title: "Change by Design", author: "Tim Brown" },
  { title: "The Design of Everyday Things", author: "Don Norman" },
  { title: "Universal Principles of Design", author: "William Lidwell, Kritina Holden & Jill Butler" },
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

export const processSteps: ProcessStep[] = [
  {
    id: "01",
    title: "[step one]",
    text: "[how you approach a new brief - your words here]",
  },
  {
    id: "02",
    title: "[step two]",
    text: "[what happens next - your words here]",
  },
  {
    id: "03",
    title: "[step three]",
    text: "[how you know it is done - your words here]",
  },
];
