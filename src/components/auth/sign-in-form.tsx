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
  type SignInFormValues,
  type SignInInput,
  signInInputSchema,
} from "@/lib/validation/sign-in";
import { useTRPC } from "@/trpc/provider";

const SUCCESS_PATH = "/";

export function SignInForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const trpc = useTRPC();

  const form = useForm<SignInFormValues, unknown, SignInInput>({
    resolver: zodResolver(signInInputSchema),
    defaultValues: { email: "", password: "" },
  });

  const signIn = useMutation(
    trpc["sign-in"].mutationOptions({
      onSuccess: () => {
        router.replace(SUCCESS_PATH);
        // Pages visited while signed out may be cached: render the header again.
        router.refresh();
      },
      onError: (error) => {
        // The client validates with the same schema, so this only happens if
        // both drift apart; show the server's messages on the right fields.
        const fieldErrors = Object.entries(error.data?.fieldErrors ?? {});
        fieldErrors.forEach(([field, messages], index) => {
          form.setError(
            field as keyof SignInInput,
            { message: messages?.[0] },
            { shouldFocus: index === 0 },
          );
        });
      },
    }),
  );

  // With Cache Components, Next.js hides the page on navigation instead of
  // unmounting it. Clear it, so the password does not stay in the document and
  // the form is ready to use if the person comes back.
  const { reset: resetForm } = form;
  const { reset: resetSignIn } = signIn;
  useLayoutEffect(() => {
    return () => {
      resetForm();
      resetSignIn();
      setShowPassword(false);
    };
  }, [resetForm, resetSignIn]);

  const isBusy = signIn.isPending || signIn.isSuccess;
  const hasFieldError =
    Object.keys(signIn.error?.data?.fieldErrors ?? {}).length > 0;

  function onSubmit(input: SignInInput) {
    if (isBusy) return;
    signIn.mutate(input);
  }

  return (
    // `method="post"` keeps the password out of the URL if the form is sent
    // before the page finishes loading its JavaScript.
    <form noValidate method="post" onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        {signIn.error && !hasFieldError && (
          <Alert variant="destructive">
            <CircleAlert aria-hidden="true" />
            <AlertTitle>Erro ao acessar a plataforma</AlertTitle>
            <AlertDescription>
              {/* Without `data`, the API did not answer and the message is the
                  browser's own, in English. */}
              {signIn.error.data
                ? signIn.error.message
                : "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."}
            </AlertDescription>
          </Alert>
        )}

        <TextField
          control={form.control}
          name="email"
          label="E-mail"
          required
          type="email"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          description="Use o e-mail informado no cadastro."
        />

        <TextField
          control={form.control}
          name="password"
          label="Senha"
          required
          type={showPassword ? "text" : "password"}
          autoComplete="current-password"
        />

        {/* Lets people check what they typed before sending (NBR 17225
            5.9.11). A native checkbox, wrapped by its label so the whole
            44px-high row is the target (NBR 17225 5.8.6). */}
        <label className="-mt-2 flex min-h-11 w-fit cursor-pointer items-center gap-3 text-sm font-medium text-foreground">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(event) => setShowPassword(event.target.checked)}
            className="size-5 cursor-pointer accent-primary"
          />
          Mostrar senha
        </label>

        <Button
          type="submit"
          size="lg"
          className="mt-2 h-11 w-full rounded-xl text-base"
          disabled={isBusy}
          focusableWhenDisabled
        >
          {isBusy ? "Acessando a plataforma…" : "Acessar a plataforma"}
        </Button>

        {/* Status message (NBR 17225 5.13.8, WCAG 4.1.3): announces the
            submission without moving focus. It stays in the DOM so screen
            readers notice when its text changes. */}
        <output aria-live="polite" className="sr-only">
          {signIn.isPending ? "Acessando a plataforma…" : ""}
        </output>
      </FieldGroup>
    </form>
  );
}
