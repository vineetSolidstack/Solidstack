"use client";

import * as React from "react";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

const themes = [
  { id: "midnight", name: "Midnight", swatch: "linear-gradient(135deg, #6d5ef8, #35d6e8)" },
  { id: "neon", name: "Neon coast", swatch: "linear-gradient(135deg, #e0257f, #ffb347)" },
  { id: "mint", name: "Mint", swatch: "linear-gradient(135deg, #0b8468, #c8f560)" },
];
const ROTATE_MS = 10_000;
const KEY = "ss-theme";

/** Midnight is the page's built-in look, so it needs no attribute. */
function paint(id: string) {
  const root = document.documentElement;
  if (id === "midnight") delete root.dataset.theme;
  else root.dataset.theme = id;
}

function remember(id: string | null) {
  try {
    if (id) localStorage.setItem(KEY, id);
    else localStorage.removeItem(KEY);
  } catch {}
}

/**
 * Recolours the landing page. By default the theme changes by itself every
 * 10 seconds; picking one stops that and is remembered for the visitor.
 * Shown as one small dot until it is tapped.
 */
export function ThemeSwitcher() {
  const [auto, setAuto] = React.useState(true);
  const [theme, setTheme] = React.useState("midnight");
  const [open, setOpen] = React.useState(false);

  // Restore a visitor's earlier choice.
  React.useEffect(() => {
    const id = requestAnimationFrame(() => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(KEY);
      } catch {}
      if (saved && themes.some((t) => t.id === saved)) {
        setAuto(false);
        setTheme(saved);
      }
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Rotate while in auto mode, the tab is visible and motion is welcome.
  React.useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setTheme((current) => {
        const next = themes[(themes.findIndex((t) => t.id === current) + 1) % themes.length].id;
        paint(next);
        return next;
      });
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [auto]);

  function choose(id: string) {
    setAuto(false);
    setTheme(id);
    paint(id);
    remember(id);
  }

  function resume() {
    setAuto(true);
    remember(null);
  }

  const current = themes.find((t) => t.id === theme) ?? themes[0];
  const spot = "absolute right-3 top-[82px] z-40 min-[560px]:fixed min-[560px]:bottom-4 min-[560px]:right-4 min-[560px]:top-auto";

  if (!open) {
    return (
      <button
        type="button"
        aria-label="Choose a colour theme"
        aria-expanded={false}
        title="Colour theme"
        onClick={() => setOpen(true)}
        className={cn(spot, "flex h-8 w-8 items-center justify-center rounded-full border border-line-2 bg-canvas/70 opacity-70 backdrop-blur-xl transition-opacity hover:opacity-100")}
      >
        <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full" style={{ background: current.swatch }} />
      </button>
    );
  }

  return (
    <div role="group" aria-label="Colour theme" className={cn(spot, "flex items-center gap-0.5 rounded-full border border-line-2 bg-canvas/85 p-1 backdrop-blur-xl")}>
      <button
        type="button"
        aria-label="Change colours automatically"
        aria-pressed={auto}
        title="Auto"
        onClick={resume}
        className={cn("flex h-8 w-8 items-center justify-center rounded-full border-2 text-ink-2 transition-colors", auto ? "border-white text-white" : "border-transparent hover:border-white/40")}
      >
        <Play aria-hidden="true" className="h-3 w-3 fill-current" />
      </button>
      {themes.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-label={`${t.name} theme`}
          aria-pressed={!auto && theme === t.id}
          title={t.name}
          onClick={() => choose(t.id)}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-500",
            theme === t.id ? (auto ? "border-white/50" : "border-white") : "border-transparent hover:border-white/40",
          )}
        >
          <span aria-hidden="true" className="h-5 w-5 rounded-full" style={{ background: t.swatch }} />
        </button>
      ))}
      <button type="button" aria-label="Hide colour themes" title="Hide" onClick={() => setOpen(false)} className="flex h-8 w-8 items-center justify-center rounded-full text-ink-3 hover:text-ink">
        <X aria-hidden="true" className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
