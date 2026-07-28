export type ThoughtLayout =
  | "left"
  | "right"
  | "large"
  | "small"
  | "media";

export type Thought = {
  id: string;
  meta?: string;
  text: string;
  layout: ThoughtLayout;
  image?: string;
  caption?: string;
};

export const thoughts: Thought[] = [
  {
    id: "007",
    meta: "28.07.26",
    text: "i was designing one day and realized i hate yellow.",
    layout: "small",
  },
  {
    id: "006",
    meta: "listening",
    text: "one more night is an insanely good track.",
    layout: "right",
  },
  {
    id: "005",
    meta: "02:47 am",
    text: "i go to bed and out of nowhere i get these raw, unique ideas that get me back to my table.",
    layout: "large",
  },
  {
    id: "004",
    text: "manchester is red.",
    layout: "large",
  },
  {
    id: "003",
    meta: "unfortunately",
    text: "stuff looks good in figma until you send it into production.",
    layout: "left",
  },
  {
    id: "002",
    meta: "ea fc",
    text: "ea fc is only fun if you got friends to play with.",
    layout: "small",
  },
  {
    id: "001",
    meta: "my desk",
    text: "i wanted to add my workstation photo in here so i'm adding it here.",
    layout: "media",
    image: "/images/personal/workstation.jpg",
    caption: "the workstation.",
  },
];

export const THOUGHT_COUNT = thoughts.length;