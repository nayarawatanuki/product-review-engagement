import { z } from "zod";

const NAME_MAX_LENGTH = 300;
const DESCRIPTION_MAX_LENGTH = 2000;
// Affiliate links carry long tracking parameters.
const URL_MAX_LENGTH = 4096;

/**
 * Only http(s): other schemes, such as `javascript:`, could run code when the
 * link is opened. `normalize` stores the URL exactly as the browser reads it.
 */
const webUrlSchema = (emptyMessage: string, subject: string) =>
  z
    .string(emptyMessage)
    .trim()
    .min(1, emptyMessage)
    .max(
      URL_MAX_LENGTH,
      `${subject} deve ter no máximo ${URL_MAX_LENGTH} caracteres.`,
    )
    .pipe(
      z.url({
        protocol: /^https?$/,
        normalize: true,
        error: `${subject} deve ser um endereço completo, iniciado por http:// ou https://.`,
      }),
    );

/** Payload accepted by `POST /api/v1/products`. Unknown keys are dropped. */
export const createProductInputSchema = z.object(
  {
    name: z
      .string("Informe o nome do produto.")
      .trim()
      .min(1, "Informe o nome do produto.")
      .max(
        NAME_MAX_LENGTH,
        `O nome deve ter no máximo ${NAME_MAX_LENGTH} caracteres.`,
      ),
    link: webUrlSchema("Informe o link do produto.", "O link"),
    image: webUrlSchema("Informe o link da imagem.", "O link da imagem"),
    description: z
      .string("A descrição deve ser um texto.")
      .trim()
      .max(
        DESCRIPTION_MAX_LENGTH,
        `A descrição deve ter no máximo ${DESCRIPTION_MAX_LENGTH} caracteres.`,
      )
      .nullish()
      .transform((description) => description || null),
  },
  "Envie os dados do produto em um objeto JSON válido.",
);

/**
 * Position of the last product already listed. `createdAt` stays a string: a
 * JavaScript `Date` would drop the microseconds and skip or repeat products.
 * Both values end up in a database filter, so their formats are strict.
 */
export const productCursorSchema = z.object({
  createdAt: z.iso
    .datetime({ offset: true })
    .regex(/^2\d{3}-.+\+00:00$/, "Invalid cursor"),
  id: z.string().regex(/^[\w-]{1,64}$/, "Invalid cursor"),
});

export const listProductsInputSchema = z
  .object({ cursor: productCursorSchema.nullish() })
  .optional();

export type CreateProductInput = z.output<typeof createProductInputSchema>;
export type ProductCursor = z.output<typeof productCursorSchema>;
