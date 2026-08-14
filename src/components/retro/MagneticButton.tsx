"use client";

import { useRef } from "react";

export function MagneticButton({
  href,
  children,
  variant = "ink",
  preserveCase = false,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "ink" | "pink" | "green" | "paper";
  preserveCase?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const external = href.startsWith("http");

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${x * 0.22}px, ${y * 0.24}px)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const bg =
    variant === "pink"
      ? "bg-[var(--pink)] text-[var(--ink)]"
      : variant === "green"
        ? "bg-[var(--green)] text-[var(--paper)]"
        : variant === "paper"
          ? "bg-[var(--paper)] text-[var(--ink)]"
          : "bg-[var(--ink)] text-[var(--paper)]";

  return (
    <a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      data-cursor="stick"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`inline-flex max-w-full items-center gap-2 border-2 border-[var(--ink)] px-4 py-3 text-[10px] font-semibold shadow-[4px_4px_0_var(--ink)] transition-transform duration-150 sm:px-5 sm:text-[11px] ${preserveCase ? "normal-case tracking-[0.04em]" : "uppercase tracking-[0.12em] sm:tracking-[0.16em]"} ${bg}`}
      style={{ fontFamily: "var(--font-mono)" }}
    >
      <span className="min-w-0 break-all">{children}</span>
    </a>
  );
}
