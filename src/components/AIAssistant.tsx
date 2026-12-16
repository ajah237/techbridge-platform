import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MessageCircle, Send, X, Sparkles, Trash2, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import ReactMarkdown from "react-markdown";
import { supabase, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "@/integrations/supabase/client";
import { resilientSupabaseFetch } from "@/integrations/supabase/localBackend";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; content: string };

const QUICK_QUESTIONS = [
  "When is the next hackathon?",
  "How do I register for an event?",
  "What bootcamps are available?",
  "How do I contact TechBridge?",
];

const AIAssistant = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const storageKey = user ? `tb_ai_chat_history:${user.id}` : null;

  // Load saved Q&A chat history for the current registered user
  useEffect(() => {
    if (!storageKey) {
      setMessages([]);
      return;
    }
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setMessages(parsed);
      } else {
        setMessages([]);
      }
    } catch {
      setMessages([]);
    }
  }, [storageKey]);

  // Persist Q&A chat history
  useEffect(() => {
    if (!storageKey) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(messages.slice(-40)));
    } catch {
      /* ignore quota errors */
    }
  }, [messages, storageKey]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, streaming, open]);

  const send = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || streaming) return;
    if (!user) {
      setMessages((m) => [
        ...m,
        { role: "user", content: text },
        {
          role: "assistant",
          content: "Please **sign in or create a free account** to ask questions in the TechBridge Q&A chat.",
        },
      ]);
      setInput("");
      return;
    }

    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setStreaming(true);

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      const accessToken = session?.access_token ?? SUPABASE_PUBLISHABLE_KEY;
      const resp = await resilientSupabaseFetch(`${SUPABASE_URL}/functions/v1/ai-chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
          apikey: SUPABASE_PUBLISHABLE_KEY,
        },
        body: JSON.stringify({ messages: next }),
      });

      if (!resp.ok || !resp.body) {
        setMessages((m) => [
          ...m,
          {
            role: "assistant",
            content:
              "Sorry, I couldn't process your question right now. You can also message our team on **/messages** or email **bfozoh@gmail.com**.",
          },
        ]);
        return;
      }

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      let lineBuffer = "";
      setMessages((m) => [...m, { role: "assistant", content: "" }]);

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        lineBuffer += decoder.decode(value, { stream: true });
        const lines = lineBuffer.split("\n");
        lineBuffer = lines.pop() ?? "";

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (payload === "[DONE]") continue;
          try {
            const json = JSON.parse(payload);
            const delta = json.choices?.[0]?.delta?.content ?? "";
            if (delta) {
              acc += delta;
              setMessages((m) => {
                const copy = [...m];
                copy[copy.length - 1] = { role: "assistant", content: acc };
                return copy;
              });
            }
          } catch {
            /* ignore partial or non-JSON comment frames */
          }
        }
      }
    } catch {
      setMessages((m) => [
        ...m.filter((msg, idx) => !(idx === m.length - 1 && msg.role === "assistant" && !msg.content)),
        {
          role: "assistant",
          content: "Sorry, something went wrong while answering your question. Please try again.",
        },
      ]);
    } finally {
      setStreaming(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
    if (storageKey) {
      try {
        localStorage.removeItem(storageKey);
      } catch {
        /* ignore */
      }
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "fixed right-4 lg:right-6 z-40 h-12 w-12 lg:h-14 lg:w-14 rounded-full bg-gradient-primary text-primary-foreground shadow-elevated flex items-center justify-center hover:scale-105 active:scale-95 transition-transform",
          "bottom-[calc(4.75rem+env(safe-area-inset-bottom))] lg:bottom-6",
        )}
        aria-label={open ? "Close Q&A chat" : "Open Q&A chat"}
        aria-expanded={open}
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}
      </button>

      {open && (
        <div
          className={cn(
            "fixed right-3 left-3 sm:left-auto sm:right-4 lg:right-6 z-40 sm:w-96 h-[64dvh] max-h-[30rem] bg-card border border-border rounded-2xl shadow-elevated flex flex-col overflow-hidden animate-fade-in",
            "bottom-[calc(8.25rem+env(safe-area-inset-bottom))] lg:bottom-24",
          )}
        >
          <div className="flex items-center justify-between gap-2 px-4 py-3 bg-gradient-primary text-primary-foreground">
            <div className="flex items-center gap-2 min-w-0">
              <Sparkles size={16} className="shrink-0" />
              <div className="min-w-0">
                <span className="font-heading font-semibold text-sm block truncate">
                  {t("ai.assistantTitle")}
                </span>
                <span className="text-[11px] opacity-85 block truncate">
                  {user ? "Ask any question about TechBridge" : "Sign in to ask questions"}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={clearChat}
                  className="p-1.5 rounded-md hover:bg-white/15 transition-colors"
                  aria-label="Clear chat"
                  title="Clear chat"
                >
                  <Trash2 size={14} />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1.5 rounded-md hover:bg-white/15 transition-colors"
                aria-label="Close chat"
              >
                <X size={15} />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3 text-sm">
            {messages.length === 0 && (
              <div className="space-y-3 py-2">
                <div className="text-muted-foreground text-center text-xs px-2 leading-relaxed">
                  {user
                    ? "Welcome! Ask us anything about the February 6, 2027 Hackathon, bootcamps, registration, or certificates."
                    : "Create a free account or sign in to ask questions and get instant help from TechBridge."}
                </div>

                {user ? (
                  <div className="flex flex-wrap gap-1.5 justify-center pt-1">
                    {QUICK_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => send(q)}
                        className="text-xs px-3 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary hover:bg-primary/15 transition-colors text-left"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex justify-center pt-1">
                    <Button
                      asChild
                      size="sm"
                      className="bg-gradient-primary text-primary-foreground gap-1.5"
                      onClick={() => setOpen(false)}
                    >
                      <Link to="/auth">
                        <LogIn size={14} /> Sign In / Create Account
                      </Link>
                    </Button>
                  </div>
                )}
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2 ${
                    m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  <div className="prose prose-sm dark:prose-invert max-w-none [&_p]:my-1 [&_ul]:my-1 [&_ol]:my-1 [&_a]:text-primary [&_a]:underline">
                    <ReactMarkdown>{m.content || "…"}</ReactMarkdown>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {user ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="border-t border-border p-2.5 flex gap-2 bg-background/60"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("ai.placeholder")}
                aria-label={t("ai.placeholder")}
                className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                disabled={streaming}
              />
              <Button
                type="submit"
                size="icon"
                className="shrink-0 bg-gradient-primary text-primary-foreground"
                disabled={streaming || !input.trim()}
                aria-label="Send question"
              >
                <Send size={16} />
              </Button>
            </form>
          ) : (
            <div className="border-t border-border p-2.5 bg-muted/30 flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground">Registered users can ask questions here.</span>
              <Button asChild size="sm" variant="outline" onClick={() => setOpen(false)}>
                <Link to="/auth">Sign In</Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default AIAssistant;
