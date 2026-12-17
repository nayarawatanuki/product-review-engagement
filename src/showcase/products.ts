import type { ProductFeedback } from "@/server/feedbacks/list-product-feedbacks";
import type { ProductWithSummary } from "@/server/products/get-product-by-id";

type ShowcaseProduct = Omit<ProductWithSummary, "score" | "createdAt">;

const shopify = (path: string) =>
  `https://cdn.shopify.com/s/files/1/${path}&width=800`;

const amazonImage = (id: string) =>
  `https://images-na.ssl-images-amazon.com/images/I/${id}._AC_UL300_SR300,200_.jpg`;

/** Real products, chosen by hand. The summaries were written by the platform. */
const products: ShowcaseProduct[] = [
  {
    id: "kit-fran-chillicake",
    name: "Kit Fran by Franciny Ehlke Chillicake",
    description: null,
    imageUrl: amazonImage("51Htaa0rKJL"),
    externalLink: "https://www.amazon.com.br/dp/B0FXNSNJGW",
    aiSummary:
      "Uma pessoa avaliou o produto como excelente, elogiando as cores, os cheiros e a qualidade.",
  },
  {
    id: "cerave-locao-hidratante",
    name: "CeraVe Loção Hidratante Corporal",
    description:
      "Hidratante corporal de textura fluida, com ácido hialurônico.",
    imageUrl: amazonImage("61vyW3Dl-7L"),
    externalLink: "https://www.amazon.com.br/dp/B07RK4HST7",
    aiSummary: null,
  },
  {
    id: "glossier-you-soie",
    name: "Glossier You Soie",
    description:
      "Perfume solar e cremoso, com notas de bergamota e leite de arroz.",
    imageUrl: shopify(
      "0627/9164/7477/files/new-glossier-fragrance-you-soie-carousel-01.jpg?v=1773944820",
    ),
    externalLink: "https://www.glossier.com/products/glossier-you-soie",
    aiSummary: null,
  },
  {
    id: "rare-beauty-soft-pinch-duo",
    name: "Rare Beauty Soft Pinch Liquid Blush Duo",
    description: "Dois blushes líquidos: um rosa frio e um rosa-chá profundo.",
    imageUrl: shopify(
      "0314/1143/7703/files/ECOMM-RARE-ALBUM-ANNIVERSARY-KIT-SP-LIQUID-BLUSH-DUO-PRODUCT-BOX.jpg?v=1762300886",
    ),
    externalLink:
      "https://www.rarebeauty.com/products/soft-pinch-liquid-blush-duo",
    aiSummary: null,
  },
  {
    id: "principia-protetor-solar",
    name: "Principia Protetor Solar PS-01 FPS 60",
    description: "Protetor solar com 5% de niacinamida, em embalagem de 40 ml.",
    imageUrl: amazonImage("61v1Sm8OlBL"),
    externalLink: "https://www.amazon.com.br/dp/B0CTR4FL63",
    aiSummary: null,
  },
  {
    id: "rare-beauty-feel-seen-mist",
    name: "Rare Beauty Find Comfort Body & Hair Mist",
    description:
      "Body splash para corpo e cabelo, com aroma fresco de melão e brisa do mar.",
    imageUrl: shopify(
      "0314/1143/7703/files/ECOMM-FEEL-SEEN-BODY-HAIR-MIST-CLOSED.jpg?v=1764623100",
    ),
    externalLink:
      "https://www.rarebeauty.com/products/find-comfort-body-hair-fragrance-mist-feel-seen",
    aiSummary: null,
  },
  {
    id: "la-roche-posay-cicaplast",
    name: "La Roche-Posay Cicaplast Baume B5+",
    description: "Bálsamo multirreparador calmante para a pele.",
    imageUrl: amazonImage("41LpbF-1WDL"),
    externalLink: "https://www.amazon.com.br/dp/B072MK7BN2",
    aiSummary: null,
  },
  {
    id: "rhode-peptide-lip-tint-ribbon",
    name: "Rhode Peptide Lip Tint Ribbon",
    description:
      "Hidratante labial com cor, em rosa translúcido, aroma de baunilha e acabamento brilhante.",
    imageUrl: shopify("0606/5451/8510/files/flatlay-square.png?v=1695258922"),
    externalLink: "https://www.rhodeskin.com/products/peptide-lip-tint-ribbon",
    aiSummary: null,
  },
  {
    id: "nivea-oleo-de-banho",
    name: "NIVEA KIT Sabonete Líquido Óleo de Banho 200ml - 2 Unidades",
    description: null,
    imageUrl: amazonImage("81BkxwkBoyL"),
    externalLink: "https://www.amazon.com.br/dp/B0F56WW6Q3",
    aiSummary:
      "Uma pessoa considerou o produto perfeito, elogiando a facilidade com que remove resíduos de maquiagem e desodorante, e não apontou nenhum aspecto negativo.",
  },
  {
    id: "glossier-cloud-paint",
    name: "Glossier Cloud Paint",
    description:
      "Blush em creme de cor leve, fácil de espalhar e de aplicar em camadas.",
    imageUrl: shopify(
      "0627/9164/7477/files/glossier-cloud-paint-beam-carousel-01.png?v=1762200966",
    ),
    externalLink: "https://www.glossier.com/products/cloud-paint",
    aiSummary: null,
  },
  {
    id: "garnier-uniform-matte",
    name: "Garnier Uniform & Matte Hidratante Facial",
    description:
      "Creme de toque seco com vitamina C e ácido hialurônico, 85 g.",
    imageUrl: amazonImage("61jby3y93gL"),
    externalLink: "https://www.amazon.com.br/dp/B0DP82WCWS",
    aiSummary: null,
  },
  {
    id: "lola-morte-subita",
    name: "Lola Cosmetics Morte Súbita Máscara Super Hidratante",
    description: "Máscara de tratamento intensivo para o cabelo, 450 g.",
    imageUrl: amazonImage("71vJXnkK-NL"),
    externalLink: "https://www.amazon.com.br/dp/B074LTNQBP",
    aiSummary: null,
  },
];

export type ShowcaseFeedback = ProductFeedback & { productId: string };

/** Real reviews, copied from the platform. Never add an invented one. */
export const publishedFeedbacks: ShowcaseFeedback[] = [
  {
    id: "nivea-nayara",
    productId: "nivea-oleo-de-banho",
    score: 5,
    comment:
      "Simplesmente perfeito, remove resíduos de maquiagem e desodorante com muita facilidade.",
    createdAt: "2026-12-17T03:11:42.665Z",
    authorFirstName: "Nayara",
  },
  {
    id: "fran-nayara",
    productId: "kit-fran-chillicake",
    score: 5,
    comment: "Amei, cores e cheiros maravilhoso. Excelente qualidade!",
    createdAt: "2026-12-17T01:09:16.851Z",
    authorFirstName: "Nayara",
  },
];

/** `null` before the first review, as in the platform. */
export const averageScore = (feedbacks: { score: number }[]) =>
  feedbacks.length
    ? feedbacks.reduce((sum, { score }) => sum + score, 0) / feedbacks.length
    : null;

export const showcaseProducts: ProductWithSummary[] = products.map(
  (product) => ({
    ...product,
    score: averageScore(
      publishedFeedbacks.filter(({ productId }) => productId === product.id),
    ),
    createdAt: "2026-12-17T00:00:00.000Z",
  }),
);
