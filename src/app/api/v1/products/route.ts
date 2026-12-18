import { z } from "zod";

import { createProductInputSchema } from "@/lib/validation/product";
import { handleTRPCRequest } from "@/server/api/handle-trpc-request";
import { rejectCrossSite } from "@/server/api/reject-cross-site";
import { canCreateProducts } from "@/server/products/can-create-products";
import { createProduct } from "@/server/products/create-product";

// A tRPC name is either a query or a mutation, never both. So that one URL
// serves the two methods, GET goes to tRPC and POST is a plain Route Handler.
export { handleTRPCRequest as GET };

export async function POST(req: Request) {
  // Without a key, any page open in the browser could add products through the
  // local server, where the endpoint is open.
  const rejection = rejectCrossSite(req);
  if (rejection) return rejection;

  try {
    if (!canCreateProducts(req.headers.get("x-admin-key"))) {
      return Response.json(
        { message: "Informe uma chave válida no cabeçalho x-admin-key." },
        { status: 401 },
      );
    }

    // Malformed JSON becomes null, which the schema rejects with a message.
    const body: unknown = await req.json().catch(() => null);
    const input = createProductInputSchema.safeParse(body);

    if (!input.success) {
      const { formErrors, fieldErrors } = z.flattenError(input.error);
      return Response.json(
        {
          message: formErrors[0] ?? "Corrija os campos indicados.",
          fieldErrors,
        },
        { status: 400 },
      );
    }

    return Response.json(await createProduct(input.data), { status: 201 });
  } catch (error) {
    console.error("[api/v1/products]", error);
    return Response.json(
      {
        message:
          "Não foi possível cadastrar o produto. Tente novamente em alguns instantes.",
      },
      { status: 500 },
    );
  }
}
