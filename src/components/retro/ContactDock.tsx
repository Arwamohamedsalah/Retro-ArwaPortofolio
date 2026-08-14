import { identity } from "@/lib/data";
import { MagneticButton } from "@/components/retro/MagneticButton";

export function ContactDock() {
  return (
    <footer id="contact" className="relative px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-[1400px] border-2 border-[var(--ink)] bg-[var(--ink)] p-6 text-[var(--paper)] shadow-[10px_10px_0_var(--pink)] md:p-12">
        <p
          className="text-[11px] uppercase tracking-[0.22em] text-[var(--crt)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          08 / Contact
        </p>
        <h2
          className="mt-3 text-4xl font-extrabold leading-[0.95] md:text-6xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Contact me
        </h2>
        <p
          className="mt-5 max-w-xl text-lg leading-7 text-[var(--paper)]/85"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Available for frontend, mobile, and UI/UX work. I have been freelancing for 2 years.
          Reach me by email, or on Upwork, Khamsat, and Mostaql.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <MagneticButton href={`mailto:${identity.email}`} variant="pink" preserveCase>
            {identity.email}
          </MagneticButton>
          <MagneticButton href={identity.links.linkedin} variant="paper">
            LinkedIn
          </MagneticButton>
          <MagneticButton href={identity.links.github} variant="paper">
            GitHub
          </MagneticButton>
          <MagneticButton href={identity.links.behance} variant="paper">
            Behance
          </MagneticButton>
        </div>

        <p
          className="mt-8 text-[11px] uppercase tracking-[0.2em] text-[var(--crt)]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          Freelance platforms
        </p>
        <div className="mt-3 flex flex-wrap gap-3">
          <MagneticButton href={identity.links.khamsat} variant="paper">
            Khamsat
          </MagneticButton>
          <MagneticButton href={identity.links.mostaql} variant="paper">
            Mostaql
          </MagneticButton>
          <MagneticButton href={identity.links.upwork} variant="paper">
            Upwork
          </MagneticButton>
        </div>

        <div
          className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--paper)]/20 pt-6 text-[10px] uppercase tracking-[0.18em] text-[var(--paper)]/60"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span>© {new Date().getFullYear()} {identity.name}</span>
          <span>Retro-future OS · No templates were harmed</span>
        </div>
      </div>
    </footer>
  );
}
