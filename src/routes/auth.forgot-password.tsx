import { createFileRoute } from "@tanstack/react-router";

import { ForgotPasswordPage } from "@/components/auth/AuthPages";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/auth/forgot-password")({
  head: () => pageMetadata("Reset password | WePrice", "Request a secure password reset link for your WePrice provider account."),
  component: ForgotPasswordPage,
});