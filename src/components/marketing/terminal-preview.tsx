"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const lines = [
  { kind: "cmd", text: "$ npx degit shipkit/starter my-saas" },
  { kind: "out", text: "✓ Cloned ShipKit into my-saas" },
  { kind: "cmd", text: "$ cd my-saas && pnpm install" },
  { kind: "out", text: "✓ 412 packages in 11s" },
  { kind: "cmd", text: "$ pnpm db:push" },
  { kind: "out", text: "✓ users · subscriptions · waitlist · newsletter" },
  { kind: "cmd", text: "$ pnpm dev" },
  { kind: "out", text: "✓ Ready on http://localhost:3000 in 1.3s" },
  { kind: "cmd", text: "$ git push origin main" },
  { kind: "ok", text: "▲ Deployed to production · shipped 🚀" },
] as const;

export function TerminalPreview() {
  const [visible, setVisible] = useState(0);

  useEffect(() => {
    if (visible >= lines.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), visible === 0 ? 600 : 550);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <div className="relative">
      {/* Glow */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-primary/30 via-secondary/20 to-transparent opacity-60 blur-3xl"
      />
      <div className="overflow-hidden rounded-xl border border-border/60 bg-[#0c0c0e] shadow-2xl ring-1 ring-white/5">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-white/5 bg-white/[0.02] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="font-mono text-[11px] text-white/40">
            ~/my-saas — zsh
          </div>
          <div className="w-9" />
        </div>
        {/* Body */}
        <div className="min-h-[260px] px-4 pb-5 pt-4 font-mono text-[12.5px] leading-[1.85]">
          {lines.slice(0, visible).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={
                line.kind === "cmd"
                  ? "text-white/90"
                  : line.kind === "ok"
                    ? "text-emerald-400"
                    : "text-white/55"
              }
            >
              {line.text}
            </motion.div>
          ))}
          {visible < lines.length && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="ml-1 inline-block h-3.5 w-1.5 translate-y-[2px] bg-white/70"
            />
          )}
        </div>
      </div>
    </div>
  );
}
