import { createContext, useContext } from "react";
import type { User } from "@supabase/supabase-js";

export type AuthSessionState = {
  user: User | null;
  ready: boolean;
};

export const AuthSessionContext = createContext<AuthSessionState>({
  user: null,
  ready: false,
});

export function useAuthSession() {
  return useContext(AuthSessionContext);
}