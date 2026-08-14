"use client";

import { about, education, identity } from "@/lib/data";
import { Motion, fadeUp } from "@/components/Motion";
import { VintageWindow } from "@/components/retro/VintageWindow";

const stats = [
  ["02", "Years freelance"],
  ["12+", "Shipped products"],
  ["03", "ITI tracks"],
  ["05", "UX case studies"],
];

export function AboutDeck() {
  return (
    <section id="about" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.22em] text-[var(--pink-deep)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              01 / About me
            </p>
            <h2
              className="mt-2 text-4xl font-extrabold leading-[0.95] md:text-6xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              About me
            </h2>
            <p className="mt-3 max-w-[28ch] text-xl font-semibold text-[var(--ink-soft)] md:text-2xl">
              {about.headline}
            </p>
          </div>
          <p
            className="max-w-sm text-lg leading-7"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Who I am, how I work, and what I studied.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <Motion.div
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <VintageWindow title="README.TXT">
              <div className="space-y-4 text-[15px] leading-7 text-[var(--ink-soft)]">
                {about.summary.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <ul className="mt-6 space-y-2">
                {about.bullets.map((b) => (
                  <li
                    key={b}
                    className="border-l-4 border-[var(--green)] pl-3 text-sm leading-6"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </VintageWindow>
          </Motion.div>

          <div className="grid gap-5 lg:col-span-5">
            <VintageWindow title="STATS.DAT" tone="pink">
              <div className="grid grid-cols-2 gap-4">
                {stats.map(([n, l]) => (
                  <div key={l}>
                    <div
                      className="text-4xl font-extrabold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {n}
                    </div>
                    <div
                      className="mt-1 text-[10px] uppercase tracking-[0.16em]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </VintageWindow>

            <VintageWindow title="EDU.LOG" tone="green">
              {education.map((e) => (
                <div key={e.title}>
                  <div
                    className="text-[10px] uppercase tracking-[0.16em] opacity-80"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {e.period}
                  </div>
                  <div className="mt-2 text-lg font-semibold">{e.title}</div>
                  <div className="mt-1 text-sm opacity-90">{e.org}</div>
                </div>
              ))}
            </VintageWindow>

            <div
              className="rotate-2 border-2 border-[var(--ink)] bg-[var(--paper)] p-4 shadow-[6px_6px_0_var(--ink)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <div className="text-[10px] uppercase tracking-[0.18em]">Current disk</div>
              <div className="mt-2 text-sm">
                {identity.titles.join("  /  ")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
