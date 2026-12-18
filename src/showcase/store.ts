"use client";

import { nanoid } from "nanoid";
import { useMemo, useSyncExternalStore } from "react";
import { z } from "zod";

import {
  type ProductFeedbackInput,
  productFeedbackInputSchema,
} from "@/lib/validation/product-feedback";
import { signUpInputSchema } from "@/lib/validation/sign-up";

// Every project in the same github.io address shares the storage.
const STORAGE_KEY = "laco:showcase";

export const visitorSchema = signUpInputSchema.pick({ firstName: true });

const visitSchema = visitorSchema.extend({
  feedbacks: z.array(
    productFeedbackInputSchema.extend({
      id: z.string(),
      createdAt: z.iso.datetime(),
    }),
  ),
});

type Visit = z.output<typeof visitSchema>;

const listeners = new Set<() => void>();

// Takes the place of the storage when the browser blocks it. It lasts until
// the page is reloaded.
let memory: string | null | undefined;

function read() {
  if (memory !== undefined) return memory;
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Anyone can edit the storage, so invalid data counts as no visit. */
function parse(value: string | null): Visit | null {
  try {
    return visitSchema.parse(JSON.parse(value ?? "null"));
  } catch {
    return null;
  }
}

function save(visit: Visit | null) {
  const value = visit && JSON.stringify(visit);
  try {
    if (value) localStorage.setItem(STORAGE_KEY, value);
    else localStorage.removeItem(STORAGE_KEY);
    memory = undefined;
  } catch {
    memory = value;
  }
  for (const notify of listeners) notify();
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  // Changes made in other tabs.
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

/** Sending the name again, such as from another tab, keeps the reviews. */
export const startVisit = (firstName: string) =>
  save({ firstName, feedbacks: parse(read())?.feedbacks ?? [] });

export const endVisit = () => save(null);

export function addFeedback(input: ProductFeedbackInput) {
  const visit = parse(read());
  if (!visit) throw new Error("No visit in progress");

  const feedback = {
    ...input,
    id: nanoid(),
    createdAt: new Date().toISOString(),
  };
  save({ ...visit, feedbacks: [feedback, ...visit.feedbacks] });
  return { id: feedback.id };
}

/** Name and reviews kept in this browser, or `null` before the name is given. */
export function useVisit() {
  const value = useSyncExternalStore(subscribe, read, () => null);
  return useMemo(() => parse(value), [value]);
}

/** Whether the browser refused to keep the data. */
export const useIsTemporary = () =>
  useSyncExternalStore(
    subscribe,
    () => memory !== undefined,
    () => false,
  );
