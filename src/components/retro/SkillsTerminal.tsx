"use client";

import { useState } from "react";
import { skillBubbles, techStack } from "@/lib/data";

const disks = Object.entries(techStack);

export function SkillsTerminal() {
  const [active, setActive] = useState(0);
  const current = disks[active];

  return (
    <section id="skills" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <p
          className="text-[11px] uppercase tracking-[0.22em] text-[var(--pink-deep)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          05 / Skills
        </p>
        <h2
          className="mt-2 text-4xl font-extrabold md:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Skills & tools
        </h2>
        <p className="mt-3 mb-8 max-w-2xl text-base leading-7 text-[var(--ink-soft)] md:text-lg">
          Click a category on the left to see the tools I use in that area.
        </p>

        <div className="grid overflow-hidden border-2 border-[var(--ink)] shadow-[8px_8px_0_var(--ink)] md:grid-cols-[280px_1fr]">
          <div className="border-b-2 border-[var(--ink)] bg-[var(--chrome)] md:border-b-0 md:border-r-2">
            <div
              className="window-titlebar px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[var(--paper)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              C:\ARWA\STACK
            </div>
            <div className="p-2">
              {disks.map(([label], i) => (
                <button
                  key={label}
                  type="button"
                  data-cursor="stick"
                  onClick={() => setActive(i)}
                  className={`mb-1 block w-full border-2 px-3 py-2 text-left text-[11px] uppercase tracking-[0.12em] ${
                    i === active
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--crt)]"
                      : "border-transparent hover:border-[var(--ink)] hover:bg-[var(--paper)]"
                  }`}
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  ▸ {label}.SYS
                </button>
              ))}
            </div>
          </div>

          <div className="crt-screen min-h-[320px] p-6 text-[var(--crt)]">
            <div
              className="mb-4 text-[11px] uppercase tracking-[0.18em] opacity-70"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              executing {current?.[0]}...
            </div>
            <div
              className="text-2xl font-extrabold text-[var(--paper)] md:text-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {current?.[0]}
            </div>
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {current?.[1].map((skill) => (
                <div
                  key={skill}
                  className="border border-[var(--crt)]/40 px-3 py-3"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <div className="text-[12px]">{skill}</div>
                  <div className="mt-2 h-2 overflow-hidden border border-[var(--crt)]">
                    <div className="h-full w-[86%] bg-[var(--crt)]" />
                  </div>
                </div>
              ))}
            </div>
            <div
              className="mt-8 flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.14em] text-[var(--paper)]/70"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {skillBubbles.slice(0, 10).map((s) => (
                <span key={s}>[{s}]</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
