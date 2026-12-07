import type { ReactNode } from "react";
import { ArrowRight, Inbox } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProviderPageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground">
          {eyebrow}
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function SectionHeading({
  title,
  detail,
  className,
}: {
  title: string;
  detail?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-4 flex flex-wrap items-end justify-between gap-2", className)}>
      <div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        {detail ? <p className="mt-1 text-sm text-muted-foreground">{detail}</p> : null}
      </div>
    </div>
  );
}

export function EmptyState({
  title,
  detail,
  action,
}: {
  title: string;
  detail: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center border border-dashed border-border px-6 py-10 text-center">
      <span className="mb-3 grid size-11 place-items-center rounded-full bg-secondary text-primary">
        <Inbox aria-hidden="true" className="size-5" />
      </span>
      <h3 className="font-semibold text-foreground">{title}</h3>
      <p className="mt-1 max-w-md text-sm leading-6 text-muted-foreground">{detail}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function InlineError({ message }: { message: string }) {
  return (
    <div className="border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive" role="alert">
      {message}
    </div>
  );
}

export function SubmitButton({
  children,
  busy,
  ...props
}: React.ComponentProps<typeof Button> & { busy?: boolean }) {
  return (
    <Button {...props} disabled={props.disabled || busy}>
      {busy ? "Saving…" : children}
      {!busy && <ArrowRight aria-hidden="true" className="size-4" />}
    </Button>
  );
}