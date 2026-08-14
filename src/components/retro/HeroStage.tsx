"use client";

import Image from "next/image";
import { identity } from "@/lib/data";
import { MagneticButton } from "@/components/retro/MagneticButton";
import { VintageWindow } from "@/components/retro/VintageWindow";
import { useEffect, useRef, useState } from "react";

const lines = [
  "C:\\USERS\\ARWA> whoami",
  "react.js + next.js developer",
  "C:\\USERS\\ARWA> status",
  "available_for_work = TRUE",
];

export function HeroStage() {
  const [typed, setTyped] = useState("");
  const full = lines.join("\n");
  const polaroidHome = useRef<HTMLDivElement | null>(null);
  const polaroidMove = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [full]);

  useEffect(() => {
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const home = polaroidHome.current;
        const el = polaroidMove.current;
        if (!home || !el) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        const r = home.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const dist = Math.hypot(dx, dy);
        const reach = Math.hypot(r.width, r.height) / 2 + 140;
        const t = Math.max(0, 1 - dist / reach);

        if (t > 0.04) {
          el.style.animationPlayState = "paused";
          el.style.transform = `translate(${dx * t * 0.22}px, ${dy * t * 0.22}px) rotate(${-5 + dx * t * 0.02}deg)`;
        } else {
          el.style.animationPlayState = "";
          el.style.transform = "";
        }
      });
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <section id="top" className="relative overflow-x-hidden px-4 pb-16 pt-20 md:px-8 md:pt-24 lg:pt-28">
      <div className="pointer-events-none absolute -right-10 top-24 z-0 h-64 w-64 rounded-full border-2 border-[var(--ink)] opacity-15" />
      <div className="pointer-events-none absolute left-8 top-40 z-0 h-24 w-24 bg-[var(--pink)]/25" />

      <div className="relative z-10 mx-auto grid max-w-[1400px] items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)]">
        <div className="min-w-0">
          <div
            className="mb-5 inline-flex items-center gap-2 border-2 border-[var(--ink)] bg-[var(--paper)] px-3 py-1 text-[10px] uppercase tracking-[0.16em]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            <span className="h-2 w-2 animate-[blink_1.1s_steps(1)_infinite] bg-[var(--green)]" />
            System ready — {identity.location}
          </div>

          <p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[var(--pink-deep)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {identity.name}
          </p>

          <h1
            className="glitch relative text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] text-[var(--ink)] sm:text-5xl md:text-6xl lg:text-[4.4rem]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <span className="relative z-10 block">
              Designing digital
              <br />
              experiences from
              <br />
              the future.
            </span>
            <span
              aria-hidden="true"
              className="glitch-copy pointer-events-none absolute inset-0 z-0 hidden text-[var(--pink)] md:block"
            >
              Designing digital
              <br />
              experiences from
              <br />
              the future.
            </span>
          </h1>

          <p
            className="mt-6 max-w-2xl text-base leading-7 text-[var(--ink)] md:text-lg md:leading-8"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {identity.titles.join(" || ")}
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--ink-soft)] md:text-base">
            Bridging design and code for modern web and cross-platform mobile apps.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton href="#work">See client work</MagneticButton>
            <MagneticButton href="#contact" variant="pink">
              Contact me
            </MagneticButton>
            <MagneticButton href={identity.links.github} variant="green">
              GitHub
            </MagneticButton>
          </div>
        </div>

        <div className="relative min-h-0 lg:min-h-[560px]">
          <VintageWindow
            title="ARWA.OS — terminal.exe"
            tone="screen"
            className="relative z-10 w-full max-w-lg"
          >
            <pre
              className="min-h-[140px] whitespace-pre-wrap break-words text-[12px] leading-6"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {typed}
              <span className="animate-[blink_1s_steps(1)_infinite]">█</span>
            </pre>
          </VintageWindow>

          <div
            ref={polaroidHome}
            className="relative z-20 mx-auto mt-6 w-[220px] lg:absolute lg:right-2 lg:top-28 lg:mx-0 lg:mt-0 lg:w-[260px]"
          >
            <div ref={polaroidMove} className="polaroid-float">
              <VintageWindow title="POLAROID.PIC" draggable>
                <div className="bg-[#f3ead6] p-2 pb-7">
                  <div
                    data-native-cursor
                    className="relative aspect-[3/4] overflow-hidden border border-[var(--ink)]/25"
                  >
                    <Image
                      src={identity.photoSrc}
                      alt={identity.name}
                      fill
                      priority
                      sizes="(min-width: 1024px) 260px, 220px"
                      className="polaroid-live"
                      style={{ objectFit: "cover", objectPosition: "50% 18%" }}
                    />
                  </div>
                  <p
                    className="mt-3 text-center text-[13px] tracking-wide text-[var(--ink)]"
                    style={{ fontFamily: "var(--font-serif)" }}
                  >
                    Arwa Mohamed Salah — ’99
                  </p>
                  <p
                    className="mt-1 text-center text-[9px] uppercase tracking-[0.18em] text-[var(--ink)]/70"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    drag the window
                  </p>
                </div>
              </VintageWindow>
            </div>
          </div>

          <div
            className="absolute -left-2 bottom-2 z-30 hidden rotate-[-8deg] border-2 border-[var(--ink)] bg-[var(--green)] px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[var(--paper)] shadow-[4px_4px_0_var(--ink)] lg:block"
            style={{ fontFamily: "var(--font-mono)", animation: "float-slow 6s ease-in-out infinite" }}
          >
            NEXT.JS + CODE
          </div>
          <div
            className="absolute right-8 top-2 z-30 hidden rotate-[8deg] border-2 border-[var(--ink)] bg-[var(--pink)] px-3 py-2 text-[10px] uppercase tracking-[0.18em] shadow-[4px_4px_0_var(--ink)] lg:block"
            style={{ fontFamily: "var(--font-mono)", animation: "float-slow 7s ease-in-out infinite" }}
          >
            ITI trained
          </div>
        </div>
      </div>
    </section>
  );
}
