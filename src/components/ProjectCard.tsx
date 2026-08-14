"use client";

import { useRef } from "react";
import { ArrowUpRight, Smartphone } from "lucide-react";

type Project = {
  name: string;
  type: string;
  highlight: string;
  tags: readonly string[];
  cta: { label: string; href: string };
  mock: "ios" | "web";
};

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement | null>(null);

  const canTilt = () => {
    if (typeof window === "undefined") return false;
    return window.matchMedia?.("(hover: hover) and (pointer: fine)")?.matches ?? false;
  };

  const onMove = (e: React.PointerEvent) => {
    if (!canTilt()) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = clamp((0.5 - py) * 6, -5, 5);
    const ry = clamp((px - 0.5) * 8, -6, 6);
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    if (!canTilt()) return;
    el.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-cursor="stick"
      className="group relative rounded-[28px] bg-[#fff6ea] p-6 transition-all duration-300 will-change-transform hover:bg-[var(--peach)]"
      style={{
        border: "1px solid rgba(109,76,56,0.12)",
        boxShadow: "0 16px 40px rgba(109,76,56,0.08)",
      }}
    >
      <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[var(--tan)]">
            {project.type}
          </div>
          <h3
            className="mt-2 text-2xl font-semibold tracking-tight text-[var(--brown)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {project.name}
          </h3>
          <p className="mt-3 max-w-[52ch] text-sm leading-6 text-[var(--tan)]">
            {project.highlight}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full px-3 py-1 text-[11px] text-[var(--brown)]"
                style={{
                  background: "rgba(237,183,137,0.45)",
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="relative shrink-0 self-start sm:self-auto">
          {project.mock === "ios" ? (
            <div
              className="relative mx-auto h-44 w-28 rounded-[22px] border sm:mx-0"
              style={{
                borderColor: "rgba(109,76,56,0.16)",
                background: "linear-gradient(180deg, #edb789, #fcdab7)",
              }}
              aria-label="iOS mockup"
            >
              <div className="absolute inset-2 rounded-[18px] bg-[#fff6ea]" />
              <div className="absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-[var(--tan)]/50" />
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] text-[var(--tan)]">
                iOS
              </div>
              <Smartphone className="absolute right-3 top-3 h-4 w-4 text-[var(--brown)] opacity-80" />
            </div>
          ) : (
            <div
              className="relative mx-auto h-44 w-full max-w-[18rem] rounded-2xl border sm:mx-0 sm:w-64"
              style={{
                borderColor: "rgba(109,76,56,0.14)",
                background: "linear-gradient(135deg, #edb789, #fcdab7)",
              }}
              aria-label="Web mockup"
            >
              <div className="absolute inset-3 rounded-xl bg-[#fff6ea]" />
              <div className="absolute left-5 top-5 flex gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--brown)]/40" />
                <span className="h-2 w-2 rounded-full bg-[var(--tan)]/50" />
                <span className="h-2 w-2 rounded-full bg-[var(--peach)]" />
              </div>
            </div>
          )}
        </div>
      </div>

      <a
        href={project.cta.href}
        className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--brown)]"
      >
        <span
          className="rounded-full px-4 py-2 transition-all duration-300 group-hover:bg-[var(--brown)] group-hover:text-[var(--cream)]"
          style={{
            background: "var(--peach)",
          }}
        >
          {project.cta.label}
        </span>
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}
