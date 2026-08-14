"use client";

import { clientReviews } from "@/lib/data";
import { Motion, fadeUp } from "@/components/Motion";
import { VintageWindow } from "@/components/retro/VintageWindow";

const tones = ["paper", "pink", "green"] as const;

export function ReviewBoard() {
  if (clientReviews.length === 0) return null;

  return (
    <section id="reviews" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <p
          className="text-[11px] uppercase tracking-[0.22em] text-[var(--pink-deep)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          07 / Client reviews
        </p>
        <h2
          className="mt-2 text-4xl font-extrabold md:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Client reviews
        </h2>
        <p className="mt-3 mb-10 max-w-2xl text-base leading-7 text-[var(--ink-soft)] md:text-lg">
          What clients said after working together — from Khamsat, Mostaql, and Upwork.
        </p>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {clientReviews.map((review, i) => (
            <Motion.div
              key={`${review.name}-${i}`}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={i % 3 === 1 ? "md:translate-y-4" : undefined}
            >
              <VintageWindow
                title={`REVIEW.${String(i + 1).padStart(2, "0")}`}
                tone={tones[i % tones.length]}
              >
                <p
                  className="text-[10px] uppercase tracking-[0.16em] opacity-70"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  {review.platform}
                  {review.project ? ` · ${review.project}` : ""}
                </p>
                <p
                  dir="auto"
                  className="mt-3 break-words text-base leading-7"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {review.quote}
                </p>
                <p
                  className="mt-5 break-words text-[12px] font-semibold tracking-[0.08em]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  — {review.name}
                </p>
              </VintageWindow>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
