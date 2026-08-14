"use client";

import Link from "next/link";
import { clientProjects, personalProjects, uxCaseStudies } from "@/lib/data";
import { Motion, fadeUp } from "@/components/Motion";

const palettes = [
  { bg: "#3f6b4e", fg: "#efe6d4" },
  { bg: "#6e5a7d", fg: "#efe6d4" },
  { bg: "#8d4d68", fg: "#efe6d4" },
  { bg: "#111110", fg: "#9dcc7a" },
  { bg: "#c989a3", fg: "#111110" },
  { bg: "#2a2926", fg: "#efe6d4" },
];

function Preview({
  index,
  name,
  mock,
}: {
  index: number;
  name: string;
  mock: "ios" | "web";
}) {
  const p = palettes[index % palettes.length]!;
  return (
    <div
      className="relative min-h-[280px] overflow-hidden border-2 border-[var(--ink)] md:min-h-[360px]"
      style={{ background: p.bg, color: p.fg }}
    >
      <div className="halftone absolute inset-0" />
      <div
        className="absolute left-4 top-4 text-[11px] uppercase tracking-[0.2em]"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {String(index + 1).padStart(2, "0")} / {mock === "ios" ? "MOBILE" : "WEB"}
      </div>
      <div
        className="absolute bottom-4 left-4 right-4 text-[18vw] font-extrabold leading-none opacity-20 md:text-[7rem]"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {name.slice(0, 2).toUpperCase()}
      </div>
      <div className="absolute right-6 top-1/2 h-24 w-24 -translate-y-1/2 rotate-12 border-2 border-current md:h-32 md:w-32" />
      <div className="absolute bottom-8 right-8 h-3 w-3 animate-[blink_1.2s_steps(1)_infinite] bg-current" />
    </div>
  );
}

function ProjectShell({
  children,
  reverse,
  tall,
}: {
  children: React.ReactNode;
  reverse: boolean;
  tall: boolean;
}) {
  return (
    <div
      className={`grid items-stretch gap-0 border-2 border-[var(--ink)] bg-[var(--paper)] shadow-[8px_8px_0_var(--ink)] transition-transform duration-300 group-hover:-translate-y-1 md:grid-cols-12 ${
        tall ? "md:min-h-[420px]" : ""
      }`}
      data-reverse={reverse ? "1" : "0"}
    >
      {children}
    </div>
  );
}

function Meta({
  badge,
  badgeClass,
  name,
  type,
  highlight,
  tags,
}: {
  badge: string;
  badgeClass: string;
  name: string;
  type?: string;
  highlight: string;
  tags: readonly string[];
}) {
  return (
    <div className="min-w-0">
      <div
        className={`inline-block max-w-full border-2 border-[var(--ink)] px-2 py-1 text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] ${badgeClass}`}
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {badge}
      </div>
      {type ? (
        <p className="mt-3 break-words text-sm text-[var(--ink-soft)]">{type}</p>
      ) : null}
      <h3
        className={`${type ? "mt-2" : "mt-4"} break-words text-2xl font-extrabold leading-[1.05] sm:text-3xl md:text-4xl`}
        style={{ fontFamily: "var(--font-display)" }}
      >
        {name}
      </h3>
      <p
        className="mt-4 max-w-[46ch] break-words text-base leading-7"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {highlight}
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span
            key={t}
            className="max-w-full break-words border border-[var(--ink)] px-2 py-1 text-[10px] uppercase tracking-[0.08em] sm:tracking-[0.12em]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProjectMagazine() {
  return (
    <section id="work" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.22em] text-[var(--green)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              02 / Client projects
            </p>
            <h2
              className="mt-2 text-4xl font-extrabold md:text-6xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Client projects
            </h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-[var(--ink-soft)] md:text-lg">
              Real work for real businesses. Click a project to open the live website.
            </p>
          </div>
        </div>

        <div className="space-y-16 md:space-y-24">
          {clientProjects.map((project, i) => {
            const reverse = i % 2 === 1;
            const tall = i % 4 === 2;
            const inner = (
              <ProjectShell reverse={reverse} tall={tall}>
                <div
                  className={`${tall ? "md:col-span-12" : reverse ? "md:col-span-5 md:order-2" : "md:col-span-7"} overflow-hidden`}
                >
                  <div className="origin-center transition-transform duration-500 group-hover:scale-[1.04] group-hover:skew-x-[-1deg]">
                    <Preview index={i} name={project.name} mock={project.mock} />
                  </div>
                </div>
                <div
                  className={`${tall ? "md:col-span-12" : reverse ? "md:col-span-7 md:order-1" : "md:col-span-5"} flex min-w-0 flex-col justify-between p-5 sm:p-6 md:p-8`}
                >
                  <Meta
                    badge="Client project"
                    badgeClass="bg-[var(--green)] text-[var(--paper)]"
                    name={project.name}
                    type={project.type}
                    highlight={project.highlight}
                    tags={project.tags}
                  />
                </div>
              </ProjectShell>
            );

            return (
              <Motion.article
                key={project.name}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10% 0px" }}
                className="group"
              >
                {project.href ? (
                  project.href.startsWith("/") ? (
                    <Link href={project.href} data-cursor="stick" className="block">
                      {inner}
                    </Link>
                  ) : (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="stick"
                      className="block"
                    >
                      {inner}
                    </a>
                  )
                ) : (
                  inner
                )}
              </Motion.article>
            );
          })}
        </div>
      </div>

      <div id="personal" className="mx-auto mt-28 max-w-[1400px]">
        <div className="mb-12">
          <p
            className="text-[11px] uppercase tracking-[0.22em] text-[var(--pink-deep)]"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            03 / Personal projects
          </p>
          <h2
            className="mt-2 text-4xl font-extrabold md:text-6xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Personal projects
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[var(--ink-soft)] md:text-lg">
            Projects I built to grow my skills. Click any project to open a full page with the idea, details, and technologies.
          </p>
        </div>

        <div className="space-y-16 md:space-y-24">
          {personalProjects.map((project, i) => {
            const reverse = i % 2 === 1;
            return (
              <Motion.article
                key={project.slug}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-10% 0px" }}
                className="group"
              >
                <Link href={`/projects/${project.slug}`} data-cursor="stick" className="block">
                  <ProjectShell reverse={reverse} tall={false}>
                    <div
                      className={`${reverse ? "md:col-span-5 md:order-2" : "md:col-span-7"} overflow-hidden`}
                    >
                      <div className="origin-center transition-transform duration-500 group-hover:scale-[1.04] group-hover:skew-x-[-1deg]">
                        <Preview index={i} name={project.name} mock={project.mock} />
                      </div>
                    </div>
                    <div
                      className={`${reverse ? "md:col-span-7 md:order-1" : "md:col-span-5"} flex min-w-0 flex-col justify-between p-5 sm:p-6 md:p-8`}
                    >
                      <Meta
                        badge="Personal project"
                        badgeClass="bg-[var(--pink)]"
                        name={project.name}
                        type={project.type}
                        highlight={project.highlight}
                        tags={project.tags}
                      />
                    </div>
                  </ProjectShell>
                </Link>
              </Motion.article>
            );
          })}
        </div>
      </div>

      <div id="lab" className="mx-auto mt-28 max-w-[1400px]">
        <p
          className="text-[11px] uppercase tracking-[0.22em] text-[var(--purple)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          04 / UI/UX case studies
        </p>
        <h2
          className="mt-2 text-4xl font-extrabold md:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          UI/UX case studies
        </h2>
        <p className="mt-3 mb-10 max-w-2xl text-base leading-7 text-[var(--ink-soft)] md:text-lg">
          Design work in Figma: research, flows, screens, and prototypes. Click a case to read the full story.
        </p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {uxCaseStudies.map((cs, i) => (
            <Motion.div
              key={cs.slug}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Link
                href={`/projects/${cs.slug}`}
                data-cursor="stick"
                className="group relative block min-w-0 overflow-hidden border-2 border-[var(--ink)] bg-[var(--paper)] p-4 shadow-[5px_5px_0_var(--ink)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-1deg] hover:bg-[var(--pink)] sm:p-5"
              >
                <div
                  className="text-[10px] uppercase tracking-[0.18em]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  CASE {String(i + 1).padStart(2, "0")}
                </div>
                <h3
                  className="mt-3 break-words text-xl font-extrabold leading-tight sm:text-2xl"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {cs.name}
                </h3>
                <p className="mt-3 break-words text-sm leading-6">{cs.description}</p>
              </Link>
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
