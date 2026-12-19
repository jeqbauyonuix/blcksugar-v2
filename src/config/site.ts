export const site = {
  name: "BLCK SUGAR",
  title: "BLCK SUGAR | A Flavor for Every Vibe",
  description:
    "Discover BLCK SUGAR in Cabuyao, Laguna. Enjoy great coffee, refreshing drinks, delicious meals, and everyday good vibes.",
  facebook: "https://www.facebook.com/profile.php?id=61559819525283",
  address: [
    "Blk 52 Lt 2 Phase 3 Mainroad",
    "St. Joseph Village 6, Butong, Cabuyao, Philippines",
  ],
};

export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent(site.address.join(", "));

export const navigation = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/#our-story" },
  { label: "Visit Us", href: "/#visit" },
];

export const canonical = process.env.SITE_URL;
export const origin = new URL(
  canonical ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : `http://localhost:${process.env.PORT || 3000}`),
);
