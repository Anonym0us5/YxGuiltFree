/**
 * Business information. Everything here is editable without touching UI code.
 * Fields set to `null` are unconfirmed and are hidden from the site until filled in.
 */
export const brand = {
  name: "Y × GuiltFree",
  shortName: "Y",
  founder: "Yashma Gill",
  platform: "Y NOT?",
  supportingLine: "Whatever your mood. There's a Y for that.",
  location: {
    venue: "Creek Walk",
    area: "DHA Phase 8",
    city: "Karachi",
    country: "Pakistan",
    // Google Maps search link built from the verified name + area. Replace with the
    // confirmed Maps listing URL when available.
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent("Y x GuiltFree Creek Walk DHA Phase 8 Karachi"),
  },
  social: {
    instagram: "https://www.instagram.com/yxguiltfree/",
    instagramHandle: "@yxguiltfree",
    founderInstagram: "https://www.instagram.com/yashmagillofficial/",
  },
  // Unverified — keep null until the brand confirms them.
  hours: null as null | { days: string; time: string }[],
  phone: null as null | string,
  email: null as null | string,
  whatsapp: null as null | string,
  concept: {
    footerNote: "Independent website concept for Y × GuiltFree.",
    // Creator credit shown in the footer. Leave empty to hide.
    creatorCredit: "",
  },
} as const;

export const nav = [
  { label: "Menu", href: "#menu" },
  { label: "The Y Experience", href: "#cups" },
  { label: "Catering", href: "#catering" },
  { label: "Our Story", href: "#story" },
] as const;
