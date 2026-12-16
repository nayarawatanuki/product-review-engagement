import { z } from "zod";

import { signUpInputSchema } from "@/lib/validation/sign-up";

/**
 * Payload accepted by the sign-in API. The e-mail is normalized exactly as in
 * the sign-up. The password is only required: repeating its rules here would
 * only help someone guessing passwords.
 */
export const signInInputSchema = z.object({
  email: signUpInputSchema.shape.email,
  password: z.string().min(1, "Informe sua senha."),
});

export type SignInFormValues = z.input<typeof signInInputSchema>;
export type SignInInput = z.output<typeof signInInputSchema>;
