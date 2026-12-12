import { redirect } from "next/navigation";

// Sign-up is the only feature so far; the home page arrives in a later spec.
export default function HomePage() {
  redirect("/auth/sign-up");
}
