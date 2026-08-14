"use client";

import { useEffect, useState } from "react";
import { identity } from "@/lib/data";

const links = [
  ["Home", "/#top"],
  ["About", "/#about"],
  ["Clients", "/#work"],
  ["Personal", "/#personal"],
  ["UX Work", "/#lab"],
  ["Skills", "/#skills"],
  ["Training", "/#log"],
  ["Reviews", "/#reviews"],
  ["Contact", "/#contact"],
] as const;

export function RetroNav() {
  const [clock, setClock] = useState("00:00:00");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB"));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b-2 border-[var(--ink)] bg-[var(--paper)]">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-2 md:px-6">
        <a
          href="/"
          data-cursor="stick"
          className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className="inline-block h-2 w-2 animate-[blink_1.2s_steps(1)_infinite] bg-[var(--green)]" />
          Arwa Mosalah
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              data-cursor="stick"
              className="shrink-0 whitespace-nowrap border-2 border-transparent px-2 py-1 text-[10px] uppercase tracking-[0.14em] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--paper)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span
            className="hidden border-2 border-[var(--ink)] bg-[var(--screen)] px-2 py-1 text-[10px] text-[var(--crt)] sm:inline"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {clock}
          </span>
          <button
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="border-2 border-[var(--ink)] bg-[var(--ink)] px-3 py-2 text-[10px] uppercase tracking-[0.16em] text-[var(--paper)] shadow-[3px_3px_0_var(--pink)] lg:hidden"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t-2 border-[var(--ink)] bg-[var(--paper)] px-4 py-4 lg:hidden">
          <div className="overflow-hidden border-2 border-[var(--ink)] shadow-[6px_6px_0_var(--ink)]">
            <div
              className="window-titlebar flex items-center justify-between px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[var(--paper)]"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              <span>Menu.exe</span>
              <span>{identity.location}</span>
            </div>
            <nav className="grid bg-[var(--paper)]">
              {links.map(([label, href], i) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-between border-t-2 border-[var(--ink)] px-4 text-[13px] uppercase tracking-[0.14em] active:bg-[var(--pink)]"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  <span>{label}</span>
                  <span className="text-[10px] text-[var(--ink-soft)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
