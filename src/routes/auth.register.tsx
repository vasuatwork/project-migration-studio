import { createFileRoute } from "@tanstack/react-router";

import { RegisterPage } from "@/components/auth/AuthPages";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/auth/register")({
  head: () => pageMetadata("Join WePrice | Provider registration", "Create a WePrice provider account."),
  component: RegisterPage,
});