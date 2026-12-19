/**
 * PROPOSED ARTWORK. Launch coverage mentions eight takeaway cup designs; the real
 * artwork was not supplied, so these eight are original concept designs, not replicas.
 */
export type CupPattern = "solid" | "type" | "stripes" | "checker" | "beans" | "dots" | "wave";

export interface CupDesign {
  id: string;
  name: string;
  persona: string;
  body: string;
  ink: string;
  accent: string;
  lid: string;
  pattern: CupPattern;
  charm: string;
}

export const cupDesigns: CupDesign[] = [
  { id: "classic", name: "The Classic", persona: "Always early. Always orders first.", body: "#FF571B", ink: "#FFF3DF", accent: "#E7470A", lid: "#FFF3DF", pattern: "solid", charm: "#FFDC75" },
  { id: "vanilla", name: "The Talker", persona: "Has a story for every table.", body: "#FFF3DF", ink: "#FF571B", accent: "#FFDCC9", lid: "#301A13", pattern: "type", charm: "#FF571B" },
  { id: "pink", name: "The Romantic", persona: "Remembers everyone's order.", body: "#FFA5B9", ink: "#301A13", accent: "#FFDCE4", lid: "#FFFAF1", pattern: "type", charm: "#FF571B" },
  { id: "retro", name: "The Regular", persona: "Same seat. Same drink. Since day one.", body: "#FFFAF1", ink: "#B45839", accent: "#FF571B", lid: "#B45839", pattern: "stripes", charm: "#ADC873" },
  { id: "checker", name: "The Wildcard", persona: "Says yes before you finish asking.", body: "#FFF3DF", ink: "#301A13", accent: "#FF571B", lid: "#FF571B", pattern: "checker", charm: "#FFA5B9" },
  { id: "beans", name: "The Purist", persona: "Has opinions about extraction.", body: "#301A13", ink: "#FFDC75", accent: "#4A2A1E", lid: "#FFF3DF", pattern: "beans", charm: "#FF571B" },
  { id: "matcha", name: "The Calm One", persona: "Unbothered. Moisturised. Matcha'd.", body: "#ADC873", ink: "#301A13", accent: "#DCE9BC", lid: "#FFFAF1", pattern: "wave", charm: "#FFA5B9" },
  { id: "butter", name: "The Sunshine", persona: "Turns a Tuesday into a plan.", body: "#FFDC75", ink: "#E7470A", accent: "#FFF3DF", lid: "#301A13", pattern: "dots", charm: "#FF571B" },
];
