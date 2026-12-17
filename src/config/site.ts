export const siteConfig = {
  name: "Laço",
  description:
    "Plataforma de avaliação e engajamento de produtos, com resumos inteligentes das opiniões da comunidade.",
} as const;

/**
 * GitHub Pages serves a showcase of the same app: fixed products, and reviews
 * kept in the browser. The platform, on Vercel, uses the database.
 */
export const isShowcase = process.env.NEXT_PUBLIC_SHOWCASE === "true";

export const PLATFORM_URL = "https://product-review-engagement.vercel.app";
