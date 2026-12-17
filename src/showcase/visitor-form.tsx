"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import { TextField } from "@/components/form/text-field";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";

import { startVisit, visitorSchema } from "./store";

export function VisitorForm() {
  const router = useRouter();
  const form = useForm({
    resolver: zodResolver(visitorSchema),
    defaultValues: { firstName: "" },
  });

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(({ firstName }) => {
        startVisit(firstName);
        router.replace("/products");
      })}
    >
      <FieldGroup>
        <TextField
          control={form.control}
          name="firstName"
          label="Nome"
          required
          autoComplete="given-name"
          description="Campo obrigatório."
        />
        <Button
          type="submit"
          size="lg"
          className="h-11 w-full rounded-xl text-base"
        >
          Entrar na demonstração
        </Button>
      </FieldGroup>
    </form>
  );
}
