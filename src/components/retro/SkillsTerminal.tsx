"use client";

import { useState } from "react";
import { skillBubbles, techStack } from "@/lib/data";

const disks = Object.entries(techStack);

const shortLabel: Record<string, string> = {
  "Frontend Languages": "Frontend Lang",
  "Frameworks/Libraries": "Frameworks",
  Styling: "Styling",
  "Design Tools": "Design Tools",
  "UI/UX Skills": "UI/UX Skills",
  Backend: "Backend",
  "Cross‑Platform": "Mobile",
  Databases: "Databases",
  "Cloud & Platforms": "Cloud",
  "Tools & Version Control": "Git Tools",
  Fundamentals: "Fundamentals",
};

export function SkillsTerminal() {
  const [active, setActive] = useState(0);
  const current = disks[active];
  const category = current?.[0] ?? "";
  const skills = current?.[1] ?? [];

  return (
    <section id="skills" className="relative overflow-x-hidden px-4 py-20 md:px-8 md:py-28">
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
          Tap a category to browse the tools and skills in that area.
        </p>

        <div className="grid min-w-0 overflow-hidden border-2 border-[var(--ink)] shadow-[8px_8px_0_var(--ink)] md:grid-cols-[minmax(0,260px)_minmax(0,1fr)]">
          <div className="min-w-0 border-b-2 border-[var(--ink)] bg-[var(--chrome)] md:border-b-0 md:border-r-2">
            <div
              className="window-titlebar px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[var(--paper)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              C:\ARWA\STACK
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-2 md:block md:space-y-1">
              {disks.map(([label], i) => {
                const mobileName = shortLabel[label] ?? label;
                return (
                  <button
                    key={label}
                    type="button"
                    data-cursor="stick"
                    onClick={() => setActive(i)}
                    className={`border-2 px-2 py-2.5 text-left text-[10px] uppercase leading-snug tracking-[0.04em] md:mb-1 md:block md:w-full md:px-3 md:tracking-[0.1em] ${
                      i === active
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--crt)]"
                        : "border-[var(--ink)]/20 bg-[var(--paper)]/60 hover:border-[var(--ink)] hover:bg-[var(--paper)]"
                    }`}
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    <span className="md:hidden">▸ {mobileName}</span>
                    <span className="hidden break-words md:inline">▸ {label}.SYS</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="crt-screen min-h-[280px] min-w-0 overflow-hidden p-4 text-[var(--crt)] sm:p-6">
            <div
              className="mb-3 break-words text-[10px] uppercase leading-snug tracking-[0.08em] opacity-70 sm:tracking-[0.14em]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              executing {category}...
            </div>
            <div
              className="break-words text-xl font-extrabold leading-tight text-[var(--paper)] sm:text-2xl md:text-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {category}
            </div>

            <div className="mt-5 grid min-w-0 gap-2">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="min-w-0 border border-[var(--crt)]/40 px-3 py-3"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <div className="break-words text-[12px] leading-snug">{skill}</div>
                  <div className="mt-2 h-2 overflow-hidden border border-[var(--crt)]">
                    <div className="h-full w-[86%] bg-[var(--crt)]" />
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-6 border-t border-[var(--crt)]/25 pt-4 text-[10px] uppercase tracking-[0.14em] text-[var(--paper)]/55"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              Quick tags
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {skillBubbles.map((s) => (
                <span
                  key={s}
                  className="border border-[var(--paper)]/25 px-2 py-1 text-[9px] uppercase tracking-[0.06em] text-[var(--paper)]/75 sm:text-[10px]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
