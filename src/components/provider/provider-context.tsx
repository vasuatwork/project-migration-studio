import { createContext, useContext } from "react";
import type { User } from "@supabase/supabase-js";

import type { ProviderProfile } from "@/lib/provider-data";

export type ProviderSession = {
  user: User;
  profile: ProviderProfile;
};

export const ProviderSessionContext = createContext<ProviderSession | null>(null);

export function useProviderSession() {
  const session = useContext(ProviderSessionContext);
  if (!session) throw new Error("Provider pages require an authenticated session.");
  return session;
}