"use client";

import { useEffect, useRef, useState } from "react";

function isFinePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches;
}

export function RetroCursor() {
  const ring = useRef<HTMLDivElement | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(isFinePointer());
  }, []);

  useEffect(() => {
    if (!on) return;
    const el = ring.current;
    if (!el) return;

    const move = (e: PointerEvent) => {
      const t = e.target as HTMLElement | null;
      const hide = Boolean(t?.closest("[data-native-cursor]"));
      el.style.opacity = hide ? "0" : "1";
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    };
    const over = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("a,button,[data-cursor='stick']")) {
        el.dataset.hot = "1";
      }
    };
    const out = () => {
      if (el) el.dataset.hot = "0";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerout", out, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
    };
  }, [on]);

  if (!on) return null;

  return (
    <div
      ref={ring}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[80] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
    >
      <div className="relative h-5 w-5 border-2 border-[var(--paper)] transition-transform duration-150 [[data-hot='1']_&]:scale-150">
        <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 bg-[var(--paper)]" />
      </div>
    </div>
  );
}
