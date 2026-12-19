import { media, type Media } from "./media";
import type { Category } from "./products";

/**
 * "What's your mood?" scenes. Photos are real drinks from the brand's Instagram. The copy
 * describes what's in the frame without naming drinks the brand hasn't named publicly.
 * `menu` sets which menu tab the CTA opens.
 */
export interface Mood {
  id: string;
  ask: string;
  headline: string;
  line: string;
  bg: string;
  ink: string;
  accent: string;
  hero: Media;
  side: Media;
  menu: Category | undefined;
}

export const moods: Mood[] = [
  {
    id: "bold",
    ask: "Something bold?",
    headline: "But first, coffee.",
    line: "Layered, iced and wearing the orange lid. The charm comes with it.",
    bg: "#1F47D6",
    ink: "#FBEFD8",
    accent: "#FF5A0A",
    hero: media.icedLatte,
    side: media.pour,
    menu: "coffee",
  },
  {
    id: "sweet",
    ask: "Something sweet?",
    headline: "Dessert, but make it a drink.",
    line: "Cream, crumble, a biscuit on top. Sharing is optional.",
    bg: "#FF3E9A",
    ink: "#160F0C",
    accent: "#FFD23F",
    hero: media.candyfloss,
    side: media.biscoff,
    menu: undefined,
  },
  {
    id: "unexpected",
    ask: "Something unexpected?",
    headline: "Try the one you've never had.",
    line: "Green layers, pink tops and the drinks you didn't know you wanted.",
    bg: "#C8DF3C",
    ink: "#160F0C",
    accent: "#FF3E9A",
    hero: media.pistachio,
    side: media.strawberry,
    menu: undefined,
  },
];
