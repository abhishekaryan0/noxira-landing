export const SITE_CONFIG = {
  name: "Noxira",
  tagline: "Powering Business Communication",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://noxira.in",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "https://app.noxira.in",
  loginUrl: `${process.env.NEXT_PUBLIC_APP_URL || "https://app.noxira.in"}/login`,
  pricingUrl: `${process.env.NEXT_PUBLIC_APP_URL || "https://app.noxira.in"}/pricing`,
  publicPricingEnabled: true,
  salesEmail: "sales@noxira.in",
};
