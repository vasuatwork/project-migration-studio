import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InlineError } from "@/components/provider/provider-ui";
import { useAuthSession } from "@/components/auth/session-context";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/weprice-logo.png.asset.json";
import { isValidProviderPassword } from "@/lib/auth-validation";

function AuthFrame({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background md:grid md:grid-cols-[minmax(300px,0.9fr)_minmax(480px,1.1fr)]">
      <aside className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-primary p-10 text-primary-foreground md:flex xl:p-14">
        <Link to="/" aria-label="WePrice home" className="relative z-10 inline-flex w-fit rounded-sm bg-background px-3 py-2">
          <img src={logo.url} alt="WePrice" className="h-9 w-auto object-contain" />
        </Link>
        <div className="relative z-10 max-w-md pb-10">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-accent">WePrice for providers</p>
          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">Your next good customer is closer than you think.</h1>
          <p className="mt-5 max-w-sm text-base leading-7 text-primary-foreground/75">
            Manage your services, bookings and availability from one place.
          </p>
          <div className="mt-9 flex items-center gap-3 text-sm text-primary-foreground/80">
            <ShieldCheck aria-hidden="true" className="size-5 text-accent" />
            <span>Upfront prices. Trusted professionals. Less admin.</span>
          </div>
        </div>
        <p className="relative z-10 text-xs text-primary-foreground/60">WePrice · Service providers across the UK</p>
      </aside>
      <section className="flex min-h-screen flex-col justify-center px-5 py-10 sm:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link to="/" aria-label="WePrice home" className="mb-12 inline-flex md:hidden">
            <img src={logo.url} alt="WePrice" className="h-9 w-auto object-contain" />
          </Link>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-accent-foreground">{eyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight text-primary">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>
    </main>
  );
}

function GoogleSignInButton({ label }: { label: string }) {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn() {
    setBusy(true);
    setError("");
    window.sessionStorage.setItem("weprice-after-google", "/dashboard");
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      window.sessionStorage.removeItem("weprice-after-google");
      setError(result.error.message || "Google sign-in could not be completed.");
      setBusy(false);
      return;
    }
    if (!result.redirected) {
      window.sessionStorage.removeItem("weprice-after-google");
      await navigate({ to: "/dashboard" });
    }
  }

  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        className="google-signin-button h-11 w-full"
        onClick={() => void signIn()}
        disabled={busy}
      >
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
          <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
        </svg>
        {busy ? "Connecting…" : label}
      </Button>
      {error ? <InlineError message={error} /> : null}
    </div>
  );
}

function FormDivider() {
  return (
    <div className="my-6 flex items-center gap-4 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
      <span className="h-px flex-1 bg-border" />
      <span>or continue with email</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

function PasswordField({
  id,
  label,
  value,
  onChange,
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: string;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        <Input
          id={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="pr-12"
          required
        />
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 -translate-y-1/2"
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          {visible ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
        </Button>
      </div>
    </div>
  );
}

export function LoginPage() {
  const navigate = useNavigate();
  const { user, ready } = useAuthSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && user) void navigate({ to: "/dashboard", replace: true });
  }, [navigate, ready, user]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (signInError) {
      setError(signInError.message);
      setBusy(false);
      return;
    }
    await navigate({ to: "/dashboard" });
  }

  if (!ready || user) return <div className="min-h-screen bg-background" />;

  return (
    <AuthFrame
      eyebrow="Provider account"
      title="Welcome back"
      description="Sign in to manage your business on WePrice."
    >
      <GoogleSignInButton label="Sign in with Google" />
      <FormDivider />
      <form className="space-y-5" onSubmit={(event) => void submit(event)}>
        <div className="space-y-2">
          <Label htmlFor="login-email">Email address</Label>
          <Input id="login-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
        <PasswordField id="login-password" label="Password" value={password} onChange={setPassword} autoComplete="current-password" />
        <div className="flex justify-end">
          <Link to="/auth/forgot-password" className="text-sm font-medium text-primary underline-offset-4 hover:underline">Forgot password?</Link>
        </div>
        {error ? <InlineError message={error} /> : null}
        <Button type="submit" className="h-11 w-full" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
          {!busy && <ArrowRight aria-hidden="true" />}
        </Button>
      </form>
      <p className="mt-7 text-center text-sm text-muted-foreground">
        New to WePrice? <Link to="/auth/register" className="font-semibold text-primary underline-offset-4 hover:underline">Join as a provider</Link>
      </p>
    </AuthFrame>
  );
}

export function RegisterPage() {
  const navigate = useNavigate();
  const { user, ready } = useAuthSession();
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (ready && user) void navigate({ to: "/dashboard", replace: true });
  }, [navigate, ready, user]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!isValidProviderPassword(password)) {
      setError("Use 8–16 characters with uppercase and lowercase letters, a number, and a special character.");
      return;
    }
    setBusy(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: window.location.origin,
        data: {
          full_name: fullName.trim(),
          phone: phone.trim(),
          company_name: companyName.trim(),
        },
      },
    });
    if (signUpError) {
      setError(signUpError.message);
      setBusy(false);
      return;
    }
    if (data.session) {
      await navigate({ to: "/business-setup" });
      return;
    }
    setConfirmation(`We sent a confirmation link to ${email.trim()}. Confirm your email to continue setting up your provider account.`);
    setBusy(false);
  }

  if (!ready || user) return <div className="min-h-screen bg-background" />;

  return (
    <AuthFrame
      eyebrow="Join WePrice"
      title="Grow your business"
      description="Create your provider account and get your services in front of local customers."
    >
      <GoogleSignInButton label="Sign up with Google" />
      <FormDivider />
      <form className="space-y-4" onSubmit={(event) => void submit(event)}>
        <div className="space-y-2">
          <Label htmlFor="register-name">Full name</Label>
          <Input id="register-name" autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-company">Company name</Label>
          <Input id="register-company" autoComplete="organization" value={companyName} onChange={(event) => setCompanyName(event.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-email">Email address</Label>
          <Input id="register-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="register-phone">Phone number</Label>
          <Input id="register-phone" type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} required />
        </div>
        <PasswordField id="register-password" label="Create password" value={password} onChange={setPassword} autoComplete="new-password" />
        <p className="text-xs leading-5 text-muted-foreground">8–16 characters, including upper and lower case, a number, and a special character.</p>
        {error ? <InlineError message={error} /> : null}
        {confirmation ? <div className="border border-accent/50 bg-accent/10 px-4 py-3 text-sm leading-6 text-foreground" role="status">{confirmation}</div> : null}
        <Button type="submit" className="h-11 w-full" disabled={busy}>
          {busy ? "Creating account…" : "Create provider account"}
          {!busy && <ArrowRight aria-hidden="true" />}
        </Button>
      </form>
      <p className="mt-7 text-center text-sm text-muted-foreground">
        Already have an account? <Link to="/auth/login" className="font-semibold text-primary underline-offset-4 hover:underline">Sign in</Link>
      </p>
    </AuthFrame>
  );
}

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    if (resetError) setError(resetError.message);
    else setSent(true);
    setBusy(false);
  }

  return (
    <AuthFrame eyebrow="Account recovery" title="Reset your password" description="We’ll email you a secure link to choose a new password.">
      {sent ? (
        <div className="space-y-5">
          <div className="border border-accent/50 bg-accent/10 px-4 py-4 text-sm leading-6 text-foreground" role="status">
            If an account exists for <strong>{email}</strong>, a password reset link is on its way.
          </div>
          <Button asChild variant="outline" className="w-full">
            <Link to="/auth/login"><ArrowLeft aria-hidden="true" /> Back to sign in</Link>
          </Button>
        </div>
      ) : (
        <form className="space-y-5" onSubmit={(event) => void submit(event)}>
          <div className="space-y-2">
            <Label htmlFor="reset-email">Email address</Label>
            <Input id="reset-email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>
          {error ? <InlineError message={error} /> : null}
          <Button type="submit" className="h-11 w-full" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</Button>
          <p className="text-center text-sm text-muted-foreground"><Link to="/auth/login" className="font-semibold text-primary">Back to sign in</Link></p>
        </form>
      )}
    </AuthFrame>
  );
}

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const [recoveryReady, setRecoveryReady] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    const checkRecoveryLink = async () => {
      const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      const isRecovery = hash.get("type") === "recovery";
      const { data, error: sessionError } = await supabase.auth.getSession();
      if (active) {
        setRecoveryReady(isRecovery && Boolean(data.session) && !sessionError);
        setChecking(false);
      }
    };
    void checkRecoveryLink();
    return () => {
      active = false;
    };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!isValidProviderPassword(password)) {
      setError("Use 8–16 characters with uppercase and lowercase letters, a number, and a special character.");
      return;
    }
    setBusy(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    if (updateError) {
      setError(updateError.message);
      setBusy(false);
      return;
    }
    setSaved(true);
    setBusy(false);
  }

  return (
    <AuthFrame eyebrow="Account recovery" title="Choose a new password" description="Set a strong password for your WePrice provider account.">
      {checking ? <p className="text-sm text-muted-foreground">Checking your reset link…</p> : null}
      {!checking && !recoveryReady ? (
        <div className="space-y-5">
          <InlineError message="This reset link is invalid or has expired. Request a new one to continue." />
          <Button asChild className="w-full"><Link to="/auth/forgot-password">Request another link</Link></Button>
        </div>
      ) : null}
      {recoveryReady && !saved ? (
        <form className="space-y-5" onSubmit={(event) => void submit(event)}>
          <PasswordField id="new-password" label="New password" value={password} onChange={setPassword} autoComplete="new-password" />
          <p className="text-xs leading-5 text-muted-foreground">8–16 characters, including upper and lower case, a number, and a special character.</p>
          {error ? <InlineError message={error} /> : null}
          <Button type="submit" className="h-11 w-full" disabled={busy}>{busy ? "Saving…" : "Save new password"}</Button>
        </form>
      ) : null}
      {saved ? (
        <div className="space-y-5">
          <div className="border border-accent/50 bg-accent/10 px-4 py-4 text-sm leading-6" role="status">Your password has been updated.</div>
          <Button className="w-full" onClick={() => void navigate({ to: "/dashboard" })}>Continue to your dashboard</Button>
        </div>
      ) : null}
    </AuthFrame>
  );
}