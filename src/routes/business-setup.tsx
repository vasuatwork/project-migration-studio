import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ProviderPageHeader } from "@/components/provider/provider-ui";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/business-setup")({
  head: () => pageMetadata("Business setup | WePrice", "Set up your WePrice provider business."),
  component: BusinessSetupPage,
});

function BusinessSetupPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <ProviderPageHeader
          eyebrow="Provider account"
          title="Set up your business"
          description="Your setup covers working hours, services, service areas and company information."
        />
        <section className="border border-border bg-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-foreground">Business details</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Continue to your dashboard to review your provider account.
          </p>
          <Button asChild className="mt-5">
            <Link to="/dashboard">Go to dashboard</Link>
          </Button>
        </section>
      </div>
    </main>
  );
}