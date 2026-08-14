import { identity } from "@/lib/data";

const items = [
  ...identity.titles,
    "MERN STACK",
    "REACT.JS",
    "NEXT.JS",
  "FIGMA TO PRODUCTION",
  "CROSS-PLATFORM",
  "ASWAN / EGYPT",
  "2 YEARS FREELANCE",
  "KHAMSAT / MOSTAQL / UPWORK",
  "AVAILABLE FOR WORK",
];

function Row({ reverse }: { reverse?: boolean }) {
  const loop = [...items, ...items];

  return (
    <div className={`flex w-max gap-10 ${reverse ? "marquee-track-rev" : "marquee-track"}`}>
      {loop.map((item, i) => (
        <span
          key={`${item}-${i}-${reverse ? "r" : "f"}`}
          className="flex items-center gap-10 text-[12px] uppercase tracking-[0.28em]"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <span className={i % 3 === 0 ? "text-[var(--crt)]" : "text-[var(--paper)]"}>
            {item}
          </span>
          <span
            className="inline-block text-[10px] text-[var(--pink)]"
            style={{ animation: "marquee-pulse 2.8s ease-in-out infinite" }}
          >
            ◆
          </span>
        </span>
      ))}
    </div>
  );
}

export function MarqueeStrip() {
  return (
    <div className="marquee-wrap relative z-20 overflow-hidden border-y-2 border-[var(--ink)] bg-[var(--ink)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[var(--pink)] via-[var(--crt)] to-[var(--pink)]" />
      <div className="marquee-mask space-y-2 py-4">
        <Row />
        <Row reverse />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[var(--crt)] via-[var(--pink)] to-[var(--crt)]" />
    </div>
  );
}
