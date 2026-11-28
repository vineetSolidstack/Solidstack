import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { Tilt } from "@/components/site/motion";

const posters = [
  { kicker: "Now showing", title: "Your website", price: "$300", line: "One payment. Live in 7 days.", href: "#pricing" },
  { kicker: "Open all night", title: "Never miss a call", price: "$89.99/mo", line: "AI receptionist, answering 24/7.", href: "#demo" },
  { kicker: "The big one", title: "Go big", price: "up to $25k", line: "Custom platforms and AI products.", href: "#custom" },
];

/** Three retro-sunset "movie poster" ads for our own offers. */
export function Posters() {
  return (
    <section aria-label="Our offers" className="poster-stage relative isolate overflow-hidden py-16 lg:py-24">
      <ul className="container-page grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr))]">
        {posters.map((p, i) => (
          <li key={p.title}>
            <Reveal delay={i * 120} className="h-full">
              <Tilt max={9}>
                <a href={p.href} className="poster group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[var(--radius-card)] border border-white/15 p-6 text-white shadow-[0_30px_80px_-30px_#ff3d9a99]">
                  <span aria-hidden="true" className="poster-sun float-y absolute left-1/2 top-[30%] h-[46%] w-[58%] -translate-x-1/2 rounded-full" />
                  <span aria-hidden="true" className="absolute inset-x-[-40%] bottom-0 top-[66%] overflow-hidden">
                    <span className="poster-grid absolute inset-x-0 top-0 h-[260%]" />
                  </span>
                  <span aria-hidden="true" className="absolute inset-x-0 top-[66%] h-px bg-[#ffe66d] shadow-[0_0_18px_4px_#ff8a4c]" />

                  <span className="relative font-mono text-[0.7rem] uppercase tracking-[0.2em] text-[#ffd9ec]">{p.kicker}</span>
                  <span className="poster-title relative mt-2 text-[2.5rem] font-black uppercase italic leading-[0.92] tracking-[-0.03em]">{p.title}</span>
                  <span className="relative mt-auto flex items-end justify-between gap-3 rounded-2xl bg-[#12062a]/80 p-4 backdrop-blur">
                    <span>
                      <span className="block text-[1.7rem] font-black italic leading-none text-[#ffe66d]">{p.price}</span>
                      <span className="mt-1.5 block text-[0.88rem] text-white">{p.line}</span>
                    </span>
                    <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ffe66d] text-[#12062a] transition-transform group-hover:translate-x-1">
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </span>
                </a>
              </Tilt>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
