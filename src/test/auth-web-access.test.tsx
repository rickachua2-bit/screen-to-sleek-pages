import { renderHook, act } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AuthProvider, useAuth } from "@/lib/auth";

const service = vi.hoisted(() => ({
  signOut: vi.fn(async () => ({ error: null })),
  signInWithPassword: vi.fn(async () => ({ data: { user: { id: "personal-user", user_metadata: { role: "personal" } }, session: null }, error: null })),
  rpc: vi.fn(),
  signUp: vi.fn(),
}));
vi.mock("@/lib/supabase", () => ({
  supabase: { rpc: service.rpc, auth: { ...service,
    getSession: async () => ({ data: { session: null } }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
  } },
  fetchProfile: async () => ({ role: "personal" }),
  fetchTransactions: async () => [],
  toUser: (user: unknown) => user,
}));

describe("web personal authentication", () => {
  it("refuses personal registration before any external sign-up call", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await act(async () => {
      await expect(result.current.signUp("personal@example.com", "Password1!", "personal", { full_name: "Personal User" })).rejects.toThrow("only in the Slikcash mobile app");
    });
    expect(service.rpc).not.toHaveBeenCalled();
    expect(service.signUp).not.toHaveBeenCalled();
  });
  it("ends the local personal session instead of completing web sign-in", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await act(async () => {
      await expect(result.current.signInWithPassword({ email: "personal@example.com", password: "Password1!" })).rejects.toThrow("only in the Slikcash mobile app");
    });
    expect(service.signOut).toHaveBeenCalledWith({ scope: "local" });
    expect(result.current.token).toBeNull();
    expect(result.current.user).toBeNull();
  });
});
