"use client";

import { experiences } from "@/lib/data";
import { Motion, fadeUp } from "@/components/Motion";

export function ExperienceBoot() {
  return (
    <section id="log" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <p
          className="text-[11px] uppercase tracking-[0.22em] text-[var(--green)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          06 / Training
        </p>
        <h2
          className="mt-2 text-4xl font-extrabold md:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Training & internships
        </h2>
        <p className="mt-3 mb-10 max-w-2xl text-base leading-7 text-[var(--ink-soft)] md:text-lg">
          Intensive programs I completed at ITI — Aswan Branch.
        </p>

        <div className="border-2 border-[var(--ink)] bg-[var(--screen)] p-5 text-[var(--crt)] shadow-[8px_8px_0_var(--ink)] md:p-8">
          <div
            className="mb-6 text-[11px] uppercase tracking-[0.18em] opacity-70"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            ARWA.OS v1999 — loading internships
          </div>
          <ol className="space-y-6">
            {experiences.map((it, i) => (
              <Motion.li
                key={it.period}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid gap-2 border-l-2 border-[var(--crt)]/40 pl-4 md:grid-cols-[160px_1fr] md:gap-8"
              >
                <div
                  className="text-[12px] uppercase tracking-[0.16em]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  [{it.period}]
                </div>
                <div>
                  <div className="text-[11px] text-[var(--pink)]" style={{ fontFamily: "var(--font-mono)" }}>
                    OK
                  </div>
                  <div
                    className="mt-1 text-2xl font-extrabold text-[var(--paper)]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {it.title}
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--crt)]/90">
                    {it.description}
                  </p>
                </div>
              </Motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
