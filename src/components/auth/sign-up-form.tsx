"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CircleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { TextField } from "@/components/form/text-field";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import {
  PASSWORD_MIN_LENGTH,
  type SignUpFormOutput,
  type SignUpFormValues,
  type SignUpInput,
  signUpFormSchema,
} from "@/lib/validation/sign-up";
import { useTRPC } from "@/trpc/provider";

const SUCCESS_PATH = "/auth/sign-up/success";

export function SignUpForm() {
  const router = useRouter();
  const trpc = useTRPC();

  const form = useForm<SignUpFormValues, unknown, SignUpFormOutput>({
    resolver: zodResolver(signUpFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      passwordConfirmation: "",
    },
  });

  const signUp = useMutation(
    trpc["sign-up"].mutationOptions({
      onSuccess: () => router.push(SUCCESS_PATH),
      onError: (error) => {
        if (error.data?.code === "CONFLICT") {
          form.setError(
            "email",
            { message: error.message },
            { shouldFocus: true },
          );
          return;
        }

        // The client validates with the same schema, so this only happens if
        // both drift apart; show the server's messages on the right fields.
        const fieldErrors = error.data?.fieldErrors ?? {};
        for (const [field, messages] of Object.entries(fieldErrors)) {
          if (messages?.[0]) {
            form.setError(field as keyof SignUpInput, { message: messages[0] });
          }
        }
      },
    }),
  );

  const isBusy = signUp.isPending || signUp.isSuccess;
  const hasFieldError =
    signUp.error?.data?.code === "CONFLICT" ||
    Object.keys(signUp.error?.data?.fieldErrors ?? {}).length > 0;

  function onSubmit({ passwordConfirmation: _, ...input }: SignUpFormOutput) {
    if (isBusy) return;
    signUp.mutate(input);
  }

  return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        {signUp.error && !hasFieldError && (
          <Alert variant="destructive">
            <CircleAlert aria-hidden="true" />
            <AlertTitle>Erro ao criar a conta</AlertTitle>
            <AlertDescription>{signUp.error.message}</AlertDescription>
          </Alert>
        )}

        {/* Related fields are grouped programmatically, as they are visually
            (NBR 17225 5.9.6). The legend is for screen readers only: the
            labels already name each field on screen. */}
        <fieldset className="grid min-w-0 gap-5 sm:grid-cols-2">
          <legend className="sr-only">Nome completo</legend>
          <TextField
            control={form.control}
            name="firstName"
            label="Nome"
            required
            autoComplete="given-name"
          />
          <TextField
            control={form.control}
            name="lastName"
            label="Sobrenome"
            required
            autoComplete="family-name"
          />
        </fieldset>

        <TextField
          control={form.control}
          name="email"
          label="E-mail"
          required
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
        />

        <TextField
          control={form.control}
          name="password"
          label="Senha"
          required
          type="password"
          autoComplete="new-password"
          description={`Mínimo de ${PASSWORD_MIN_LENGTH} caracteres.`}
        />

        <TextField
          control={form.control}
          name="passwordConfirmation"
          label="Confirmar senha"
          required
          type="password"
          autoComplete="new-password"
        />

        <Button
          type="submit"
          size="lg"
          className="mt-2 h-11 w-full rounded-xl text-base"
          disabled={isBusy}
          focusableWhenDisabled
        >
          {isBusy ? "Criando conta…" : "Criar conta"}
        </Button>

        {/* Status message (NBR 17225 5.13.8, WCAG 4.1.3): announces the
            submission without moving focus. It stays in the DOM so screen
            readers notice when its text changes. */}
        <output aria-live="polite" className="sr-only">
          {signUp.isPending ? "Criando conta…" : ""}
        </output>
      </FieldGroup>
    </form>
  );
}
