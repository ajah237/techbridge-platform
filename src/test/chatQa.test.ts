import { describe, it, expect, beforeEach } from "vitest";
import {
  resetLocalDbCache,
  resilientSupabaseFetch,
  ensureSupportConversationForUser,
  loadLocalDb,
  saveLocalDb,
} from "@/integrations/supabase/localBackend";

async function askAiChat(token: string, question: string): Promise<string> {
  const res = await resilientSupabaseFetch(
    "https://rmtusfikecejennwrkxr.supabase.co/functions/v1/ai-chat",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        messages: [{ role: "user", content: question }],
      }),
    },
  );
  expect(res.status).toBe(200);
  const sseText = await res.text();
  const dataLine = sseText.split("\n").find((l) => l.startsWith("data: {"));
  const parsed = JSON.parse((dataLine || "").replace(/^data:\s*/, ""));
  return parsed.choices[0].delta.content as string;
}

describe("Site-Grounded Registered User Chat & Q&A System", () => {
  let token = "";

  beforeEach(async () => {
    localStorage.clear();
    sessionStorage.clear();
    resetLocalDbCache();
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
    token = session.access_token;
  });

  it("answers exact site-specific questions (hackathon date, prizes, judges, payment, services, mentors)", async () => {
    const dateReply = await askAiChat(token, "When is the hackathon?");
    expect(dateReply).toContain("February 6, 2027");
    expect(dateReply).toContain("Yaoundé Conference Centre");

    const prizeReply = await askAiChat(token, "What are the hackathon prizes?");
    expect(prizeReply).toContain("500,000 FCFA");
    expect(prizeReply).toContain("250,000 FCFA");

    const payReply = await askAiChat(token, "Can I pay with MTN Mobile Money?");
    expect(payReply).toContain("MTN Mobile Money");
    expect(payReply).toContain("+237 6 92 16 96 74");

    const judgeReply = await askAiChat(token, "Who are the hackathon judges?");
    expect(judgeReply).toContain("Dr. Amina Nkeng");

    const servicesReply = await askAiChat(token, "What services does TechBridge offer?");
    expect(servicesReply).toContain("Software Development");
    expect(servicesReply).toContain("Hackathon Organization");
  });

  it("answers dynamically from newly added events in the site database", async () => {
    const db = loadLocalDb();
    db.events.push({
      id: "ev-custom-99",
      title: "Douala Cloud DevOps Intensive 2027",
      slug: "douala-cloud-devops-2027",
      event_type: "bootcamp",
      status: "published",
      start_date: "2027-04-15T09:00:00.000Z",
      end_date: "2027-04-20T17:00:00.000Z",
      location: "Douala, Cameroon",
      venue: "Douala Innovation Hub",
      overview: "Kubernetes, Docker, and Terraform hands-on training.",
      tags: ["DevOps", "Kubernetes", "Douala"],
    });
    saveLocalDb(db);

    const reply = await askAiChat(token, "Tell me about the Douala Kubernetes DevOps bootcamp");
    expect(reply).toContain("Douala Cloud DevOps Intensive 2027");
    expect(reply).toContain("Douala Innovation Hub");
    expect(reply).toContain("April 15, 2027");
  });

  it("strictly refuses off-site unrelated questions instead of giving generic responses", async () => {
    const reply = await askAiChat(token, "What is the recipe for chocolate cake?");
    expect(reply).toContain("could not find information");
    expect(reply).toContain("only answer questions based on content published on this website");
  });

  it("logs every user question for admins and provisions Support conversation for new users", async () => {
    await askAiChat(token, "When is the hackathon?");
    const db = loadLocalDb();
    expect(
      db.contact_submissions.some(
        (c) => c.email === "newstudent@yaounde.cm" && c.message.includes("When is the hackathon?"),
      ),
    ).toBe(true);

    const { conversationId } = ensureSupportConversationForUser("new-user-123");
    const conv = db.conversations.find((c) => c.id === conversationId);
    expect(conv).toBeTruthy();
  });
});
