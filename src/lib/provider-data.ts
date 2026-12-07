import type { User } from "@supabase/supabase-js";

import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

export const SERVICE_CATEGORIES = [
  "Electrical",
  "Plumbing",
  "Gas & Heating",
  "HVAC",
  "Drainage",
  "Locksmiths",
  "Cleaning",
  "General repairs",
] as const;

export type ProviderProfile = Tables<"provider_profiles">;

export async function ensureProviderProfile(user: User): Promise<ProviderProfile> {
  const { data: existing, error: readError } = await supabase
    .from("provider_profiles")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (readError) throw readError;
  if (existing) return existing;

  const metadata = user.user_metadata;
  const fullName = metadata["full_name"];
  const phone = metadata["phone"];
  const companyName = metadata["company_name"];
  const { data: created, error: createError } = await supabase
    .from("provider_profiles")
    .insert({
      user_id: user.id,
      email: user.email ?? "",
      full_name: typeof fullName === "string" ? fullName : "",
      phone: typeof phone === "string" ? phone : null,
      company_name: typeof companyName === "string" ? companyName : null,
    })
    .select("*")
    .single();

  if (createError) {
    const { data: latest, error: retryError } = await supabase
      .from("provider_profiles")
      .select("*")
      .eq("user_id", user.id)
      .maybeSingle();
    if (latest) return latest;
    throw retryError ?? createError;
  }

  return created;
}

export function formatGBP(value: number | null | undefined) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(value ?? 0);
}

export function formatDate(value: string | null | undefined) {
  if (!value) return "Date to be confirmed";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date to be confirmed";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function formatDateTime(value: string | null | undefined) {
  if (!value) return "Time to be confirmed";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Time to be confirmed";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

export function getInitials(name: string | null | undefined) {
  const words = (name ?? "WePrice Provider").trim().split(/\s+/).filter(Boolean);
  return words.slice(0, 2).map((word) => word.charAt(0).toUpperCase()).join("") || "WP";
}