import { z } from "zod";

export const PASSWORD_MIN_LENGTH = 8;

// bcrypt ignores every byte after the 72nd, so longer passwords would be
// silently truncated. Limiting by bytes (not characters) covers accents/emoji.
const PASSWORD_MAX_BYTES = 72;
const NAME_MAX_LENGTH = 100;
const EMAIL_MAX_LENGTH = 254;

const fitsInBcrypt = (password: string) =>
  new TextEncoder().encode(password).length <= PASSWORD_MAX_BYTES;

const nameSchema = (emptyMessage: string, tooLongMessage: string) =>
  z.string().trim().min(1, emptyMessage).max(NAME_MAX_LENGTH, tooLongMessage);

/** Payload accepted by the sign-up API. Validated again on the server. */
export const signUpInputSchema = z.object({
  firstName: nameSchema(
    "Informe seu nome.",
    `O nome deve ter no máximo ${NAME_MAX_LENGTH} caracteres.`,
  ),
  lastName: nameSchema(
    "Informe seu sobrenome.",
    `O sobrenome deve ter no máximo ${NAME_MAX_LENGTH} caracteres.`,
  ),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .min(1, "Informe seu e-mail.")
    .max(
      EMAIL_MAX_LENGTH,
      `O e-mail deve ter no máximo ${EMAIL_MAX_LENGTH} caracteres.`,
    )
    .pipe(z.email("Informe um e-mail válido, por exemplo: nome@empresa.com.")),
  password: z
    .string()
    .min(1, "Informe sua senha.")
    .min(
      PASSWORD_MIN_LENGTH,
      `A senha deve ter no mínimo ${PASSWORD_MIN_LENGTH} caracteres.`,
    )
    // The limit is in bytes (accents count double), so the message names no
    // character count that could be wrong for the person typing it.
    .refine(
      fitsInBcrypt,
      "A senha excede o tamanho máximo permitido. Use uma senha mais curta.",
    ),
});

/** Form-only schema: adds the confirmation, which never leaves the browser. */
export const signUpFormSchema = signUpInputSchema
  .extend({
    passwordConfirmation: z.string().min(1, "Confirme sua senha."),
  })
  .refine((data) => data.password === data.passwordConfirmation, {
    path: ["passwordConfirmation"],
    message: "As senhas informadas não coincidem.",
  });

export type SignUpInput = z.output<typeof signUpInputSchema>;
export type SignUpFormValues = z.input<typeof signUpFormSchema>;
export type SignUpFormOutput = z.output<typeof signUpFormSchema>;
