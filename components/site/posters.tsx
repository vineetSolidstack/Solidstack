import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { Tilt } from "@/components/site/motion";

const posters = [
  {
    no: "01",
    kicker: "Now showing",
    title: ["Your", "website"],
    price: "$300",
    unit: "one payment",
    line: "Pick a site. We make it yours. Live in 7 days.",
    href: "#pricing",
    image: "/landing/neon-street.jpg",
    tint: "#ff2e93",
    glow: "#ff2e9366",
  },
  {
    no: "02",
    kicker: "Open all night",
    title: ["Never miss", "a call"],
    price: "$89.99",
    unit: "per month",
    line: "An AI receptionist that answers 24/7 and books the appointment.",
    href: "#demo",
    image: "/landing/night-lights.jpg",
    tint: "#22d3ee",
    glow: "#22d3ee55",
  },
  {
    no: "03",
    kicker: "The big one",
    title: ["Go", "big"],
    price: "Up to $25k",
    unit: "fixed quote",
    line: "Custom platforms, dashboards and AI products.",
    href: "#custom",
    image: "/landing/city-aerial.jpg",
    tint: "#ffb020",
    glow: "#ffb02055",
  },
];

/** Three cinematic, photo-backed "film poster" ads for our own offers. */
export function Posters() {
  return (
    <section aria-label="Our offers" className="container-page py-10 min-[700px]:py-16 lg:py-24">
      <ul className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 py-6 min-[700px]:mx-0 min-[700px]:grid min-[700px]:gap-5 min-[700px]:overflow-visible min-[700px]:p-0 min-[700px]:gap-6 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
        {posters.map((p, i) => (
          <li key={p.no} className="w-[82%] shrink-0 snap-center min-[700px]:w-auto">
            <Reveal delay={i * 130} className="h-full">
              <Tilt max={8}>
                <a
                  href={p.href}
                  className="group relative isolate flex aspect-[3/4] flex-col overflow-hidden rounded-[var(--radius-card)] text-white"
                  style={{ boxShadow: `0 40px 90px -35px ${p.glow}, 0 0 0 1px #ffffff1f` }}
                >
                  {/* Photo, colour wash and film grain */}
                  <Image
                    src={p.image}
                    alt=""
                    fill
                    sizes="(min-width: 1000px) 380px, 100vw"
                    className="-z-20 scale-105 object-cover transition-transform duration-[1600ms] ease-[var(--ease)] group-hover:scale-[1.16]"
                  />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 mix-blend-color" style={{ backgroundColor: p.tint, opacity: 0.55 }} />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-black/55 via-black/10 to-black/90" />
                  <span aria-hidden="true" className="poster-scan absolute inset-0 -z-10" />

                  {/* Inner frame, like a printed poster */}
                  <span aria-hidden="true" className="pointer-events-none absolute inset-3 rounded-[calc(var(--radius-card)-0.6rem)] border border-white/25" />

                  <span className="relative flex items-center justify-between p-7 font-mono text-[0.68rem] uppercase tracking-[0.22em]">
                    <span className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: p.tint, boxShadow: `0 0 10px 2px ${p.tint}` }} />
                      {p.kicker}
                    </span>
                    <span aria-hidden="true" className="text-white/70">
                      {p.no} / 03
                    </span>
                  </span>

                  <span className="relative mt-auto block px-7">
                    <span className="block font-black uppercase italic leading-[0.86] tracking-[-0.04em]" style={{ fontSize: "clamp(2.9rem, 5.2vw, 4.1rem)" }}>
                      <span className="block">{p.title[0]}</span>
                      <span className="poster-neon block" style={{ color: p.tint, "--neon": p.tint } as React.CSSProperties}>
                        {p.title[1]}
                      </span>
                    </span>
                    <span className="mt-4 block max-w-[26ch] text-[0.95rem] leading-snug text-white/90">{p.line}</span>
                  </span>

                  <span className="relative m-3 mt-6 flex items-center justify-between gap-3 rounded-[calc(var(--radius-card)-0.6rem)] border border-white/15 bg-black/55 px-5 py-4 backdrop-blur-md">
                    <span>
                      <span className="block text-[1.75rem] font-black leading-none tracking-[-0.03em]">{p.price}</span>
                      <span className="mt-1.5 block font-mono text-[0.66rem] uppercase tracking-[0.18em] text-white/75">{p.unit}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-black transition-transform duration-500 ease-[var(--ease)] group-hover:rotate-45"
                      style={{ backgroundColor: p.tint }}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </span>
                </a>
              </Tilt>
            </Reveal>
          </li>
        ))}
      </ul>
      <p aria-hidden="true" className="text-center font-mono text-[0.68rem] uppercase tracking-[0.18em] text-ink-3 min-[700px]:hidden">Swipe to see more →</p>
    </section>
  );
}
