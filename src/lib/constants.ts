export const SITE_CONFIG = {
  name: "Noxira",
  tagline: "Powering Business Communication",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://noxira.io",
  appUrl: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  loginUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/login`,
  pricingUrl: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/pricing`,
  publicPricingEnabled: true,
  salesEmail: "sales@noxira.io",
};
