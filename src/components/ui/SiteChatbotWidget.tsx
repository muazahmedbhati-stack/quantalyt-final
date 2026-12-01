"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Bot,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import type { PublicRuntimeConfig } from "@/lib/admin-types";

interface UiMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  modeTag?: string;
}

const STARTER_PROMPTS = [
  "What AI automation & web services do you build?",
  "Can you build an AI chatbot or WhatsApp bot?",
  "How do I contact Quantalyt on WhatsApp?",
];

export function SiteChatbotWidget({
  chatbot,
  whatsappButtonVisible,
}: {
  chatbot: PublicRuntimeConfig["chatbot"];
  whatsappButtonVisible: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: chatbot.welcomeMessage,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0]?.id === "welcome") {
        return [{ id: "welcome", role: "assistant", content: chatbot.welcomeMessage }];
      }
      return prev;
    });
  }, [chatbot.welcomeMessage]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  if (!chatbot.enabled) return null;

  async function sendMessage(textToSend?: string) {
    const content = (textToSend ?? input).trim();
    if (!content || loading) return;
    if (content.length > chatbot.maxPromptChars) {
      setError(`Keep messages under ${chatbot.maxPromptChars} characters.`);
      return;
    }

    setError(null);
    if (!textToSend) setInput("");

    const userMsg: UiMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setLoading(true);

    try {
      const apiMessages = nextHistory
        .filter((m) => m.id !== "welcome")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        error?: string;
        mode?: string;
      };

      if (!res.ok || !data.ok || !data.reply) {
        setError(
          data.error ||
            "Unable to reach assistant right now. Try WhatsApp at +92 339 7444694."
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: data.reply || "",
          modeTag: data.mode === "live_ai" ? "Live AI" : "Verified Guide",
        },
      ]);
    } catch {
      setError("Network error while sending message. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function resetConversation() {
    setError(null);
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: chatbot.welcomeMessage,
      },
    ]);
  }

  // Offset neatly relative to the floating WhatsApp button with clean 16px breathing room.
  const launcherPositionClass = whatsappButtonVisible
    ? "bottom-20 left-4 sm:bottom-6 sm:left-[200px]"
    : "bottom-4 left-4 sm:bottom-6 sm:left-6";

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open ${chatbot.botName} chat assistant`}
          className={`fixed ${launcherPositionClass} z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#8B2CFF]/50 bg-[#0D0D14]/95 px-4 py-2.5 text-sm font-medium text-white shadow-[0_10px_35px_rgba(139,44,255,0.3)] backdrop-blur-xl transition duration-200 hover:-translate-y-0.5 hover:border-[#A855F7] hover:bg-[#13131E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]`}
        >
          <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#A855F7] opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#C084FC]" />
          </span>
          <Bot className="h-4 w-4 text-[#C084FC]" aria-hidden="true" />
          <span>{chatbot.botName}</span>
        </button>
      ) : null}

      {open ? (
        <div
          role="dialog"
          aria-label={`${chatbot.botName} Assistant`}
          className="fixed bottom-4 right-4 z-[65] flex h-[min(78dvh,560px)] w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#09090D]/95 text-white shadow-[0_28px_100px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:bottom-6 sm:right-6"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B2CFF]/40 bg-[#8B2CFF]/15 text-[#D8B4FE]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{chatbot.botName}</p>
                <p className="text-[11px] text-zinc-400">
                  {chatbot.hasAiBackend ? "Live LLM Gateway" : "Grounded Knowledge Assistant"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetConversation}
                aria-label="Reset conversation"
                title="Reset conversation"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat assistant"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-md bg-gradient-to-r from-[#8B2CFF] to-[#6366F1] text-white"
                      : "rounded-bl-md border border-white/10 bg-white/[0.05] text-zinc-200"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
                {msg.modeTag ? (
                  <span className="mt-1 px-1 text-[10px] uppercase tracking-wider text-zinc-500">
                    {msg.modeTag}
                  </span>
                ) : null}
              </div>
            ))}

            {loading ? (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-4 py-2.5 text-xs text-zinc-400">
                  Thinking...
                </div>
              </div>
            ) : null}

            {messages.length === 1 ? (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {STARTER_PROMPTS.map((starter) => (
                  <button
                    key={starter}
                    type="button"
                    onClick={() => void sendMessage(starter)}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-left text-xs text-zinc-300 transition hover:border-[#8B2CFF]/50 hover:bg-[#8B2CFF]/15 hover:text-white"
                  >
                    {starter}
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          {error ? (
            <div className="border-t border-rose-500/20 bg-rose-500/10 px-4 py-2 text-xs text-rose-200">
              {error}
            </div>
          ) : null}

          {chatbot.showLeadShortcut ? (
            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-2 text-xs">
              {siteConfig.whatsappUrl ? (
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-emerald-300 transition hover:text-emerald-200"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>WhatsApp {siteConfig.whatsappLocalNumber}</span>
                </a>
              ) : (
                <span className="text-zinc-500">Direct Consultation</span>
              )}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="font-medium text-[#D8B4FE] transition hover:text-white"
              >
                Book Strategy Call →
              </Link>
            </div>
          ) : null}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage();
            }}
            className="flex items-center gap-2 border-t border-white/10 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={chatbot.maxPromptChars}
              placeholder={chatbot.placeholderText}
              aria-label="Message Quantalyt assistant"
              className="min-h-11 flex-1 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#8B2CFF] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8B2CFF] text-white transition hover:bg-[#9D4BFF] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : null}
    </>
  );
}
