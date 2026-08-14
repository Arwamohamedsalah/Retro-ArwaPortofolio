"use client";

import { useRef, useState } from "react";

export function VintageWindow({
  title,
  children,
  className = "",
  style,
  draggable = false,
  tone = "paper",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  draggable?: boolean;
  tone?: "paper" | "screen" | "pink" | "green";
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ on: false, x: 0, y: 0, l: 0, t: 0 });
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const bg =
    tone === "screen"
      ? "bg-[var(--screen)] text-[var(--crt)]"
      : tone === "pink"
        ? "bg-[var(--pink)]"
        : tone === "green"
          ? "bg-[var(--green)] text-[var(--paper)]"
          : "bg-[var(--paper)]";

  return (
    <div
      ref={ref}
      className={`overflow-hidden border-2 border-[var(--ink)] shadow-[6px_6px_0_var(--ink)] ${bg} ${className}`}
      style={{
        ...style,
        transform: `translate(${pos.x}px, ${pos.y}px)`,
      }}
    >
      <div
        onPointerDown={(e) => {
          if (!draggable) return;
          if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
          drag.current = { on: true, x: e.clientX, y: e.clientY, l: pos.x, t: pos.y };
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current.on) return;
          setPos({
            x: drag.current.l + (e.clientX - drag.current.x),
            y: drag.current.t + (e.clientY - drag.current.y),
          });
        }}
        onPointerUp={() => {
          drag.current.on = false;
        }}
        className="window-titlebar flex items-center justify-between gap-2 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[var(--paper)]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        <span className="min-w-0 truncate">{title}</span>
        <span className="flex shrink-0 gap-1">
          <i className="block h-2.5 w-2.5 bg-[var(--paper)]" />
          <i className="block h-2.5 w-2.5 bg-[var(--crt)]" />
          <i className="block h-2.5 w-2.5 bg-[var(--pink)]" />
        </span>
      </div>
      <div className="min-w-0 break-words p-4">{children}</div>
    </div>
  );
}
