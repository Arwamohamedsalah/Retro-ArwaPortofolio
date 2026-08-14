import Link from "next/link";
import { RetroNav } from "@/components/retro/RetroNav";
import { VintageWindow } from "@/components/retro/VintageWindow";
import { MagneticButton } from "@/components/retro/MagneticButton";
import type { OwnProject } from "@/lib/data";

function liveLabel(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectCase({ project }: { project: OwnProject }) {
  return (
    <div className="flex flex-1 flex-col">
      <RetroNav />
      <main className="px-4 pb-20 pt-20 md:px-8 md:pt-24 lg:pt-28">
        <div className="mx-auto max-w-[1100px]">
          <Link
            href="/#work"
            data-cursor="stick"
            className="inline-flex border-2 border-[var(--ink)] bg-[var(--paper)] px-3 py-2 text-[10px] uppercase tracking-[0.16em] shadow-[3px_3px_0_var(--ink)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            ← Back
          </Link>

          <p
            className="mt-8 text-[11px] uppercase tracking-[0.22em] text-[var(--pink-deep)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            PROJECT.EXE / {project.year}
          </p>
          <h1
            className="mt-3 break-words text-3xl font-extrabold leading-[0.95] sm:text-4xl md:max-w-[18ch] md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {project.name}
          </h1>
          <p
            className="mt-4 break-words text-base leading-7 text-[var(--ink-soft)] md:text-xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            {project.role} · {project.type}
          </p>

          {project.liveUrl ? (
            <div className="mt-6">
              <MagneticButton href={project.liveUrl} variant="green">
                Visit live site
              </MagneticButton>
            </div>
          ) : null}

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <VintageWindow title="IDEA.TXT">
                <p className="text-[16px] leading-8">{project.idea}</p>
              </VintageWindow>

              <div className="mt-5">
                <VintageWindow title="DETAILS.LOG" tone="screen">
                  <ol
                    className="space-y-4 text-[13px] leading-7"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    {project.details.map((line, i) => (
                      <li key={line}>
                        <span className="text-[var(--pink)]">
                          [{String(i + 1).padStart(2, "0")}]
                        </span>{" "}
                        {line}
                      </li>
                    ))}
                  </ol>
                </VintageWindow>
              </div>
            </div>

            <div className="grid gap-5 lg:col-span-5">
              <VintageWindow title="STACK.SYS" tone="green">
                <div
                  className="text-[10px] uppercase tracking-[0.18em] opacity-80"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  Technologies used
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="border-2 border-[var(--paper)]/40 bg-[var(--ink)]/20 px-2 py-1 text-[11px] uppercase tracking-[0.12em]"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </VintageWindow>

              <VintageWindow title="STATUS.DAT" tone="pink">
                <div className="space-y-3 text-sm" style={{ fontFamily: "var(--font-mono)" }}>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.16em] opacity-70">Year</div>
                    <div className="mt-1 text-lg font-semibold">{project.year}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.16em] opacity-70">Role</div>
                    <div className="mt-1 text-lg font-semibold">{project.role}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.16em] opacity-70">Type</div>
                    <div className="mt-1 text-lg font-semibold">{project.type}</div>
                  </div>
                  {project.liveUrl ? (
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.16em] opacity-70">Live</div>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor="stick"
                        className="mt-1 inline-block text-lg font-semibold underline decoration-2 underline-offset-4"
                      >
                        {liveLabel(project.liveUrl)}
                      </a>
                    </div>
                  ) : null}
                </div>
              </VintageWindow>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
