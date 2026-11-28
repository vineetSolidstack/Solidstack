"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import { AUDIT_CTA } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

/**
 * Phones only: a booking button that stays at the bottom once the hero has
 * scrolled away, and steps aside when the form itself is on screen.
 */
export function MobileCta() {
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    const form = document.getElementById("audit");
    let formVisible = false;
    const update = () => setShow(window.scrollY > 520 && !formVisible);
    const io = new IntersectionObserver(([e]) => {
      formVisible = e.isIntersecting;
      update();
    });
    if (form) io.observe(form);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-canvas/90 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-500 ease-[var(--ease)] min-[560px]:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <a
        href="#audit"
        tabIndex={show ? 0 : -1}
        aria-hidden={!show}
        className="btn-primary-grad flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[0.95rem] font-medium text-white"
      >
        {AUDIT_CTA}
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </a>
    </div>
  );
}
