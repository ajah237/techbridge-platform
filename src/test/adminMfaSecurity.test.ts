import { describe, it, expect, beforeEach } from "vitest";
import {
  isAuthorizedAdminEmail,
  loadLocalDb,
  resetLocalDbCache,
  verifyAdminMfaCode,
  isAdminMfaVerified,
  lockAdminMfaSession,
  updateAdminMfaPin,
  getMfaLockoutState,
  signInWithGoogleLocal,
  resilientSupabaseFetch,
} from "@/integrations/supabase/localBackend";

describe("Admin Role Isolation & Cryptographic MFA PIN Security", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    resetLocalDbCache();
    lockAdminMfaSession();
  });

  it("authorizes bfozoh@gmail.com, ajahbefere@gmail.com, and borisco4love@yahoo.com as default admins", () => {
    expect(isAuthorizedAdminEmail("bfozoh@gmail.com")).toBe(true);
    expect(isAuthorizedAdminEmail("ajahbefere@gmail.com")).toBe(true);
    expect(isAuthorizedAdminEmail("borisco4love@yahoo.com")).toBe(true);
    expect(isAuthorizedAdminEmail("BORISCO4LOVE@YAHOO.COM")).toBe(true);
    expect(isAuthorizedAdminEmail("AJAHBEFERE@GMAIL.COM")).toBe(true);
    expect(isAuthorizedAdminEmail("participant@example.com")).toBe(false);
    expect(isAuthorizedAdminEmail("random@gmail.com")).toBe(false);
  });

  it("allows all authorized admins including borisco4love@yahoo.com to unlock MFA with 237692", async () => {
    const session = await signInWithGoogleLocal("ajahbefere@gmail.com", "Ajah Befere", "password123");
    const userId = session.user.id;

    expect(isAdminMfaVerified(userId)).toBe(false);

    const res = verifyAdminMfaCode("237692", userId, "ajahbefere@gmail.com");
    expect(res.ok).toBe(true);
    expect(isAdminMfaVerified(userId)).toBe(true);

    const borisSession = await signInWithGoogleLocal("borisco4love@yahoo.com", "Boris", "password123");
    const borisRes = verifyAdminMfaCode("237692", borisSession.user.id, "borisco4love@yahoo.com");
    expect(borisRes.ok).toBe(true);
    expect(isAdminMfaVerified(borisSession.user.id)).toBe(true);
  });

  it("prevents DevTools sessionStorage forgery from bypassing Admin MFA", async () => {
    const session = await signInWithGoogleLocal("ajahbefere@gmail.com", "Ajah Befere", "password123");
    const userId = session.user.id;

    sessionStorage.setItem(
      "tb_admin_mfa_session_v1",
      JSON.stringify({ userId, verifiedAt: Date.now(), lastActivityAt: Date.now() }),
    );
    expect(isAdminMfaVerified(userId)).toBe(false);
  });

  it("triggers 15-minute lockout after 5 failed PIN attempts", async () => {
    const session = await signInWithGoogleLocal("ajahbefere@gmail.com", "Ajah Befere", "password123");
    const userId = session.user.id;

    for (let i = 1; i <= 4; i++) {
      const fail = verifyAdminMfaCode("000000", userId, "ajahbefere@gmail.com");
      expect(fail.ok).toBe(false);
      expect(getMfaLockoutState(userId).locked).toBe(false);
    }

    const fifth = verifyAdminMfaCode("000000", userId, "ajahbefere@gmail.com");
    expect(fifth.ok).toBe(false);
    expect(getMfaLockoutState(userId).locked).toBe(true);

    // Even the correct PIN is rejected while locked out
    const blocked = verifyAdminMfaCode("237692", userId, "ajahbefere@gmail.com");
    expect(blocked.ok).toBe(false);
  });

  it("requires current PIN before updating PIN and invalidates old PIN afterwards", async () => {
    const session = await signInWithGoogleLocal("bfozoh@gmail.com", "TechBridge Admin", "password123");
    const userId = session.user.id;

    expect(() => updateAdminMfaPin("111111", "987654", userId)).toThrow();

    updateAdminMfaPin("237692", "987654", userId);
    lockAdminMfaSession(userId);

    // Old PIN no longer works
    expect(verifyAdminMfaCode("237692", userId, "bfozoh@gmail.com").ok).toBe(false);
    // New PIN works
    expect(verifyAdminMfaCode("987654", userId, "bfozoh@gmail.com").ok).toBe(true);
  });

  it("rejects empty password login attempts for password-protected admin accounts", async () => {
    loadLocalDb();
    const res = await resilientSupabaseFetch("https://rmtusfikecejennwrkxr.supabase.co/auth/v1/token?grant_type=password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "ajahbefere@gmail.com", password: "" }),
    });
    expect(res.status).toBe(400);
  });

  it("migrates legacy pre-v3 localStorage DB so ajahbefere@gmail.com has admin role and 237692 unlocks immediately", () => {
    // Simulate older browser DB created before secondAdminUserId was seeded, with tampered plaintext PIN & stale lockout
    localStorage.setItem(
      "tb_local_db_v2",
      JSON.stringify({
        users: [
          {
            id: "11111111-1111-4111-8111-111111111111",
            email: "bfozoh@gmail.com",
            password: "password123",
            mfa_pin: "999999",
          },
        ],
        profiles: [],
        user_roles: [],
        site_settings: [{ id: "global", admin_mfa_pin: "999999" }],
        mfa_lockouts: {
          "11111111-1111-4111-8111-222222222222": { failedAttempts: 5, lockedUntil: Date.now() + 600_000 },
        },
      }),
    );

    const db = loadLocalDb();
    const ajah = db.users.find((u) => u.email === "ajahbefere@gmail.com");
    expect(ajah).toBeTruthy();
    expect(db.user_roles.some((r) => r.user_id === ajah?.id && r.role === "admin")).toBe(true);
    expect(getMfaLockoutState(ajah?.id).locked).toBe(false);

    const res = verifyAdminMfaCode("237692", ajah?.id, "ajahbefere@gmail.com");
    expect(res.ok).toBe(true);
    expect(isAdminMfaVerified(ajah?.id)).toBe(true);
  });
});
