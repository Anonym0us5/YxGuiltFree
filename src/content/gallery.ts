import { media, type Media } from "./media";

/**
 * "Life at Y." frames: real photos from the brand's Instagram, stored locally.
 * `size` controls the frame shape in the grid.
 */
export interface GalleryItem {
  id: string;
  title: string;
  image: Media;
  size: "tall" | "wide" | "square";
}

export const gallery: GalleryItem[] = [
  { id: "g1", title: "Two of a kind", image: media.cupsCharms, size: "tall" },
  { id: "g2", title: "Behind the bar", image: media.pourStill, size: "wide" },
  { id: "g3", title: "Pink on top", image: media.candyfloss, size: "square" },
  { id: "g4", title: "Biscuit, obviously", image: media.biscoff, size: "square" },
  { id: "g5", title: "Wedding duty", image: media.cartMenu, size: "tall" },
  { id: "g6", title: "Heads up", image: media.headsUp, size: "square" },
  { id: "g7", title: "Fresh off the server", image: media.pourStill2, size: "wide" },
  { id: "g8", title: "Green layers", image: media.pistachio, size: "square" },
];
