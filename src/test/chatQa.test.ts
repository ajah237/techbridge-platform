import { describe, it, expect, beforeEach } from "vitest";
import {
  resetLocalDbCache,
  resilientSupabaseFetch,
  ensureSupportConversationForUser,
  loadLocalDb,
} from "@/integrations/supabase/localBackend";

describe("Registered User Chat & Q&A System", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    resetLocalDbCache();
  });

  it("answers a newly registered user's hackathon question via ai-chat and logs it for admins", async () => {
    const signupRes = await resilientSupabaseFetch(
      "https://rmtusfikecejennwrkxr.supabase.co/auth/v1/signup",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: "newstudent@yaounde.cm",
          password: "mysecretpassword",
          data: { full_name: "Marie Atangana" },
        }),
      },
    );
    expect(signupRes.status).toBe(200);
    const session = await signupRes.json();
    expect(session.access_token).toBeTruthy();

    const chatRes = await resilientSupabaseFetch(
      "https://rmtusfikecejennwrkxr.supabase.co/functions/v1/ai-chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: "When is the next hackathon?" }],
        }),
      },
    );
    expect(chatRes.status).toBe(200);
    const sseText = await chatRes.text();
    expect(sseText).toContain("February 6, 2027");
    expect(sseText).toContain("Marie");

    const db = loadLocalDb();
    expect(
      db.contact_submissions.some(
        (c) => c.email === "newstudent@yaounde.cm" && c.message.includes("When is the next hackathon?"),
      ),
    ).toBe(true);
  });

  it("provisions a TechBridge Support direct conversation for newly registered users", () => {
    const { conversationId } = ensureSupportConversationForUser("new-user-123");
    const db = loadLocalDb();
    const conv = db.conversations.find((c) => c.id === conversationId);
    expect(conv).toBeTruthy();
    const welcomeMsgs = db.messages.filter((m) => m.conversation_id === conversationId);
    expect(welcomeMsgs.length).toBeGreaterThan(0);
    expect(welcomeMsgs[0].content).toContain("6th February 2027");
  });
});
