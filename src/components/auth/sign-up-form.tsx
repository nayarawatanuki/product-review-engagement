"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { CircleAlert } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useState } from "react";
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
  const [showPasswords, setShowPasswords] = useState(false);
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
        const fieldErrors = Object.entries(error.data?.fieldErrors ?? {});
        fieldErrors.forEach(([field, messages], index) => {
          form.setError(
            field as keyof SignUpInput,
            { message: messages?.[0] },
            { shouldFocus: index === 0 },
          );
        });
      },
    }),
  );

  // With Cache Components, Next.js hides the page on navigation instead of
  // unmounting it. Clear it, so the passwords do not stay in the document and
  // the form is ready to use if the person comes back.
  const { reset: resetForm } = form;
  const { reset: resetSignUp } = signUp;
  useLayoutEffect(() => {
    return () => {
      resetForm();
      resetSignUp();
      setShowPasswords(false);
    };
  }, [resetForm, resetSignUp]);

  const isBusy = signUp.isPending || signUp.isSuccess;
  const hasFieldError =
    signUp.error?.data?.code === "CONFLICT" ||
    Object.keys(signUp.error?.data?.fieldErrors ?? {}).length > 0;

  function onSubmit({ passwordConfirmation: _, ...input }: SignUpFormOutput) {
    if (isBusy) return;
    signUp.mutate(input);
  }

  return (
    // `method="post"` keeps the passwords out of the URL if the form is sent
    // before the page finishes loading its JavaScript.
    <form noValidate method="post" onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        {signUp.error && !hasFieldError && (
          <Alert variant="destructive">
            <CircleAlert aria-hidden="true" />
            <AlertTitle>Erro ao criar a conta</AlertTitle>
            <AlertDescription>
              {/* Without `data`, the API did not answer and the message is the
                  browser's own, in English. */}
              {signUp.error.data
                ? signUp.error.message
                : "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."}
            </AlertDescription>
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
          description="Você usará este e-mail para acessar a plataforma."
        />

        <TextField
          control={form.control}
          name="password"
          label="Senha"
          required
          type={showPasswords ? "text" : "password"}
          autoComplete="new-password"
          description={`Mínimo de ${PASSWORD_MIN_LENGTH} caracteres.`}
        />

        <TextField
          control={form.control}
          name="passwordConfirmation"
          label="Confirmar senha"
          required
          type={showPasswords ? "text" : "password"}
          autoComplete="new-password"
        />

        {/* Lets people check what they typed before sending (NBR 17225
            5.9.11). A native checkbox, wrapped by its label so the whole
            44px-high row is the target (NBR 17225 5.8.6). */}
        <label className="-mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-sm font-medium text-foreground">
          <input
            type="checkbox"
            checked={showPasswords}
            onChange={(event) => setShowPasswords(event.target.checked)}
            className="size-5 cursor-pointer accent-primary"
          />
          Mostrar senhas
        </label>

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
