/**
 * Real brand media, supplied from Y × GuiltFree's public Instagram (@yxguiltfree) and
 * stored locally in /public/media. Fine for a private pitch; confirm usage rights with the
 * brand before any public launch. Captions describe only what is visible: no drink names,
 * prices or claims that the brand has not published.
 */
export interface Media {
  src: string;
  alt: string;
  poster?: string;
  w: number;
  h: number;
  /** Required attribution for licensed (non-brand) photos. */
  credit?: { author: string; url: string; license: string; licenseUrl: string };
}

const m = (src: string, alt: string, w = 720, h = 880, poster?: string): Media => ({ src: `/media/${src}`, alt, w, h, poster: poster && `/media/${poster}` });

export const media = {
  drinksReel: m("drinks-reel.mp4", "A reel of iced drinks at Y, each wearing an orange Y charm", 600, 734, "drinks-reel-poster.webp"),
  pourOver: m("pour-over.mp4", "A barista making pour-over coffee behind the counter", 1280, 720, "pour-over-poster.webp"),
  weddingCart: m("wedding-cart.mp4", "Y's coffee station at a wedding, with guests in festive dress", 600, 774, "wedding-cart-poster.webp"),
  karaoke: m("karaoke.mp4", "A guest singing into a microphone at a busy evening event", 540, 960, "karaoke-poster.webp"),

  cupsCharms: m("cups-charms.webp", "A barista holding two iced coffees with orange Y lids and leather Y charms", 1080, 1440),
  icedLatte: m("drink-iced-latte.webp", "An iced coffee layered over milk, with Y's orange lid and charm", 720, 860),
  pour: m("drink-pour.webp", "Chocolate sauce pouring into an iced drink tagged with a Y charm", 720, 840),
  chocolate: m("drink-chocolate.webp", "A chocolate drink topped with whipped cream, almonds on the side", 720, 840),
  pistachio: m("drink-pistachio.webp", "A green layered iced drink with a crumble on top", 720, 880),
  biscoff: m("drink-biscoff.webp", "A caramel-coloured drink topped with cream and a Lotus biscuit", 720, 850),
  strawberry: m("drink-strawberry.webp", "An iced drink with a thick pink layer over dark coffee", 720, 880),
  candyfloss: m("drink-candyfloss.webp", "An iced latte crowned with a cloud of pink floss", 720, 880),
  cartMenu: m("cart-menu.webp", "A guest at Y's wedding coffee station beside its illustrated menu board", 720, 930),
  cartGuest: m("cart-guest.webp", "A guest posing under floral installations at a wedding", 720, 930),
  pourStill: m("pour-8.webp", "A barista pouring from a gooseneck kettle into a pour-over dripper", 1280, 720),
  pourStill2: m("pour-12.webp", "A glass server of freshly brewed coffee", 1280, 720),
  houseRules: m("sign-1.webp", "Y's illustrated basement house rules sign: games, arcade, PS, pool and karaoke", 900, 1124),
  dearBoys: m("sign-2.webp", "Y's playful wall sign, signed off 'Love, Y'", 900, 1124),
  headsUp: m("sign-3.webp", "Y's illustrated 'Heads up!' wall sign about seating", 900, 1124),
  mascot: m("mascot.webp", "Y × GuiltFree's logo artwork: an orange y with its pink sunglasses-wearing friend on a checkerboard floor", 1080, 1080),

  /*
   * Stand-in food photography. No photo of Zaki's Baingan Fries was supplied, so these are
   * Creative Commons photos of eggplant fries from elsewhere, shown with attribution and a
   * clear "representative photo" note. Replace with Y's own photos before launch.
   */
  friesMain: {
    ...m("fries-main.webp", "Crumb-coated eggplant fries in an enamel dish beside a pot of dip", 844, 555),
    credit: { author: "whatleydude", url: "https://www.flickr.com/photos/whatleydude/5694185679/", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  },
  friesTop: {
    ...m("fries-top.webp", "Golden panko-crusted eggplant fries on rocket with a creamy dip, from above", 760, 760),
    credit: { author: "Gary Soup", url: "https://www.flickr.com/photos/garysoup/30269488993/", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/" },
  },
} as const;
