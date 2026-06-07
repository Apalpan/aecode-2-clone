"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { ASSISTANT, type ChatOption } from "@/lib/content";
import { asset } from "@/lib/utils";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

type Message =
  | { id: number; role: "assistant"; text: string; chips?: string[] }
  | { id: number; role: "user"; text: string };

export function AIAssistantDemo() {
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "assistant", text: ASSISTANT.greeting },
  ]);
  const [typing, setTyping] = useState(false);
  const idRef = useRef(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [messages, typing, reduce]);

  useEffect(() => {
    return () => timers.current.forEach(clearTimeout);
  }, []);

  const ask = (option: ChatOption) => {
    if (typing) return;
    setMessages((m) => [
      ...m,
      { id: idRef.current++, role: "user", text: option.q },
    ]);
    setTyping(true);
    const t = setTimeout(
      () => {
        setTyping(false);
        setMessages((m) => [
          ...m,
          {
            id: idRef.current++,
            role: "assistant",
            text: option.a,
            chips: option.chips,
          },
        ]);
      },
      reduce ? 250 : 900,
    );
    timers.current.push(t);
  };

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-ae-violet/20 blur-[120px]" />
      </div>

      <div className="container-ae">
        <SectionHeading
          eyebrow={ASSISTANT.eyebrow}
          title={
            <>
              Tu <span className="text-gradient">copiloto de aprendizaje</span> AECODE.
            </>
          }
          subtitle={ASSISTANT.subtitle}
        />

        <Reveal className="mt-12">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-ae-2xl border border-white/[0.08] bg-ae-surface/70 shadow-card backdrop-blur-xl">
            {/* Barra superior del asistente */}
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-ae-bg-deep/60 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="relative grid h-9 w-9 place-items-center rounded-full border border-ae-cyan/30 bg-ae-bg">
                  <Image
                    src={asset("/brand/aecodito.png")}
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7 object-contain"
                  />
                  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-ae-bg-deep bg-ae-green" />
                </div>
                <div>
                  <div className="text-sm font-bold leading-tight">
                    {ASSISTANT.assistantName}
                  </div>
                  <div className="font-label text-[11px] text-ae-green">en línea</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ae-cyan/25 bg-ae-cyan/10 px-2.5 py-1 font-label text-[11px] font-semibold uppercase tracking-wide text-ae-cyan">
                <Sparkles className="h-3 w-3" /> Demo IA
              </span>
            </div>

            {/* Hilo de chat */}
            <div
              ref={scrollRef}
              className="flex h-[360px] flex-col gap-3 overflow-y-auto px-4 py-5 sm:px-5"
            >
              <AnimatePresence initial={false}>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={
                      msg.role === "user" ? "flex justify-end" : "flex justify-start"
                    }
                  >
                    <div
                      className={
                        msg.role === "user"
                          ? "max-w-[80%] rounded-ae-lg rounded-br-sm bg-ae-primary px-4 py-2.5 text-sm text-white"
                          : "max-w-[85%] rounded-ae-lg rounded-bl-sm border border-white/[0.07] bg-ae-bg/50 px-4 py-2.5 text-sm text-ae-text"
                      }
                    >
                      {msg.text}
                      {msg.role === "assistant" && msg.chips && (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {msg.chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full border border-ae-cyan/25 bg-ae-cyan/[0.08] px-2.5 py-1 text-xs text-ae-cyan"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-ae-lg rounded-bl-sm border border-white/[0.07] bg-ae-bg/50 px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-ae-soft"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sugerencias / entrada simulada */}
            <div className="border-t border-white/[0.06] bg-ae-bg-deep/40 px-4 py-4 sm:px-5">
              <div className="mb-3 flex flex-wrap gap-2">
                {ASSISTANT.options.map((opt) => (
                  <button
                    key={opt.q}
                    type="button"
                    onClick={() => ask(opt)}
                    disabled={typing}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-ae-muted transition-colors hover:border-ae-violet/40 hover:text-ae-text disabled:opacity-50"
                  >
                    {opt.q}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 rounded-full border border-white/10 bg-ae-bg/50 px-4 py-2.5">
                <input
                  type="text"
                  readOnly
                  placeholder="Escribe o elige una pregunta de arriba…"
                  aria-label="Pregunta al copiloto AECODE (demo)"
                  className="w-full bg-transparent text-sm text-ae-text placeholder:text-ae-soft focus:outline-none"
                />
                <button
                  type="button"
                  aria-label="Enviar"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ae-primary text-white"
                  style={{ backgroundImage: "linear-gradient(90deg,#4465ee,#6d12e3)" }}
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
