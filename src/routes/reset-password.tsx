import { createFileRoute } from "@tanstack/react-router";

import { ResetPasswordPage } from "@/components/auth/AuthPages";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/reset-password")({
  head: () => pageMetadata("Choose a new password | WePrice", "Set a new password for your WePrice provider account."),
  component: ResetPasswordPage,
});