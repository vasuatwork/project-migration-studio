import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ProviderPageHeader } from "@/components/provider/provider-ui";
import { pageMetadata } from "@/lib/metadata";

export const Route = createFileRoute("/dashboard")({
  head: () => pageMetadata("Provider dashboard | WePrice", "Your WePrice provider workspace."),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <ProviderPageHeader
          eyebrow="Provider account"
          title="Your dashboard"
          description="Your provider workspace is ready for its business details."
        />
        <section className="border border-border bg-card p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-foreground">Set up your business</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            Add your services, working hours, service areas and company documents to complete your provider profile.
          </p>
          <Button asChild className="mt-5">
            <Link to="/business-setup">Continue setup</Link>
          </Button>
        </section>
      </div>
    </main>
  );
}