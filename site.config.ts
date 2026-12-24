import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Krafts With K",
  shortName: "Krafts With K",
  tagline: "Personalized crafts and event decor in the GTA, from custom signage and rental easels to place cards and party favours.",
  category: "Personalized crafts and event decor",
  schemaType: "LocalBusiness",
  area: "GTA, ON",
  siteUrl: "https://krafts-with-k-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "floral-elegant",
    colors: { accent: "#c98a8a" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "Personalized crafts and event decor in the GTA",
    headline: "All things krafty, for your special moments",
    subhead: "Krafts With K creates personalized crafts and event decor across the GTA, including custom welcome signs and wedding signage, easel and card box rentals, hand poured customized candles, party favours and oyster shell place cards. DM to order.",
    primaryCta: { label: "DM to order", href: "https://ig.me/m/krafts.with.k" },
    images: [
      { src: "/images/post-6.jpg", alt: "White easel with a welcome sign and floral arrangement at an outdoor event", width: 1255, height: 1673 },
      { src: "/images/post-4.jpg", alt: "Oyster shell place cards with gold edges", width: 1296, height: 1296 },
      { src: "/images/post-2.jpg", alt: "Teddy bear paint your own plaster kit for a first birthday", width: 1296, height: 1504 },
    ],
    secondaryCta: { label: "See the crafts", href: "#gallery" },
  },

  highlights: [
    "Custom signage",
    "Easel and card box rentals",
    "Customized candles",
    "Party favours and paint kits",
    "Oyster shell place cards",
  ],

  about: {
    title: "Personalized touches for your event",
    body: [
      "Krafts With K creates all things krafty, along with event decor and rentals, serving the GTA.",
      "From handcrafted, gold edged oyster shell place cards that add a touch of coastal elegance to custom teddy bear paint your own plaster kits made for a first birthday, every piece is personalized for your celebration.",
    ],
    image: { src: "/images/post-8.jpg", alt: "Oyster shell place card on a pink napkin at a table setting", width: 3072, height: 4096 },
  },

  menu: {
    label: "Services",
    title: "Crafts, decor and rentals",
    variant: "list",
    showPrices: false,
    priceNote: "DM us for inquiries, to place an order or to ask about rental availability and prices.",
    groups: [
      {
        title: "Event decor and rentals",
        items: [
          { name: "Custom welcome signs and wedding signage", description: "Custom signage for weddings and events." },
          { name: "White easel rentals", description: "Timeless white easels available to rent, with custom signage available." },
          { name: "Acrylic card box rentals", description: "Acrylic card boxes with customizable lettering to match your event colours." },
          { name: "Oyster shell place cards", description: "Handcrafted, gold edged oyster shell place cards." },
        ],
      },
      {
        title: "Personalized crafts",
        items: [
          { name: "Hand poured customized candles", description: "Hand poured candles customized for you." },
          { name: "Party favours and plaster paint kits", description: "Personalized party favours and paint your own plaster kits." },
          { name: "Custom decals", description: "Custom decals for your event." },
          { name: "Personalized crewnecks", description: "Personalized crewnecks." },
        ],
      },
    ],
    footnote: "Serving the GTA. DM to place an order.",
  },

  gallery: {
    title: "Recent creations",
    items: [
      { src: "/images/post-6.jpg", width: 1255, height: 1673, alt: "White easel with a welcome sign at an outdoor event", caption: "Easel rental and signage", href: "https://www.instagram.com/p/De0cq-ZFlJg/" },
      { src: "/images/post-4.jpg", width: 1296, height: 1296, alt: "Gold edged oyster shell place cards", caption: "Oyster shell place cards", href: "https://www.instagram.com/p/Dfi6TVpu5xP/" },
      { src: "/images/post-8.jpg", width: 3072, height: 4096, alt: "Oyster shell place card at a table setting", caption: "Place card setting", href: "https://www.instagram.com/p/DchHm7hlj1N/" },
      { src: "/images/post-2.jpg", width: 1296, height: 1504, alt: "Teddy bear plaster paint kit", caption: "First birthday paint kit", href: "https://www.instagram.com/p/DgnRminJ-Kp/" },
      { src: "/images/post-7.jpg", width: 1290, height: 1720, alt: "White acrylic card box with blue lettering", caption: "Acrylic card box", href: "https://www.instagram.com/p/De0aIuwlr5a/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "krafts.with.k",
    embeds: ["https://www.instagram.com/p/De0cq-ZFlJg/", "https://www.instagram.com/p/Dfi6TVpu5xP/", "https://www.instagram.com/p/DgnRminJ-Kp/"],
  },

  order: {
    label: "Order",
    title: "Plan your custom order",
    intro: "For any inquiries or to place an order, please DM. Serving the GTA.",
    headerCtaLabel: "Order",
    dmMessage: "Hi Krafts With K! I would like to ask about an order.\nItem or rental:\nEvent date:\nColours or wording:",
    links: [
      { label: "DM to order", href: "https://ig.me/m/krafts.with.k" },
    ],
    note: "GTA, ON. DM to order.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I order?", a: "For any inquiries or to place an order, please DM." },
    { q: "What can I rent?", a: "White easels and acrylic card boxes are available to rent, with custom signage and customizable lettering." },
    { q: "What personalized items do you make?", a: "Custom signage, hand poured customized candles, party favours, plaster paint kits, oyster shell place cards, custom decals and personalized crewnecks." },
    { q: "Where do you serve?", a: "Across the GTA." },
  ],

  contact: {
    title: "Contact",
    area: "GTA, ON",
    socials: [
    ],
  },

  seo: {
    title: "Krafts With K | Personalized crafts and event decor in the GTA",
    description: "Personalized crafts and event decor in the GTA: custom signage, white easel and acrylic card box rentals, customized candles, party favours and oyster shell place cards. DM to order.",
    keywords: ["event decor GTA", "easel rental GTA", "oyster shell place cards", "Krafts With K"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
