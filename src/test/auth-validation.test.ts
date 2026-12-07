import { describe, expect, it } from "vitest";

import { isValidProviderPassword } from "@/lib/auth-validation";

describe("provider password rules", () => {
  it("accepts a password meeting all source requirements", () => {
    expect(isValidProviderPassword("WePrice9!" )).toBe(true);
  });

  it("requires 8 through 16 characters", () => {
    expect(isValidProviderPassword("Aa1!abc")).toBe(false);
    expect(isValidProviderPassword("Aa1!abcdefghijklm")).toBe(false);
  });

  it("requires lowercase, uppercase, a number, and a special character", () => {
    expect(isValidProviderPassword("WEPRICE9!")).toBe(false);
    expect(isValidProviderPassword("weprice9!")).toBe(false);
    expect(isValidProviderPassword("WePrice!!")).toBe(false);
    expect(isValidProviderPassword("WePrice99")).toBe(false);
  });
});