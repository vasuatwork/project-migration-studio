import { createFileRoute } from "@tanstack/react-router";

import { LoginPage } from "@/components/auth/AuthPages";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/auth/login")({
  head: () => pageMetadata("Provider sign in | WePrice", "Sign in to your WePrice provider account."),
  component: LoginPage,
});