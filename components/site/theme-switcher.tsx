"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const themes = [
  { id: "", name: "Midnight", swatch: "linear-gradient(135deg, #6d5ef8, #35d6e8)" },
  { id: "neon", name: "Neon coast", swatch: "linear-gradient(135deg, #e0257f, #ffb347)" },
  { id: "mint", name: "Mint", swatch: "linear-gradient(135deg, #0b8468, #c8f560)" },
];

function applyTheme(id: string) {
  const root = document.documentElement;
  if (id) root.dataset.theme = id;
  else delete root.dataset.theme;
  try {
    if (id) localStorage.setItem("ss-theme", id);
    else localStorage.removeItem("ss-theme");
  } catch {}
}

/** Lets a visitor recolour the landing page. The choice is remembered in their browser. */
export function ThemeSwitcher() {
  const [theme, setTheme] = React.useState("");

  React.useEffect(() => {
    const id = requestAnimationFrame(() => setTheme(document.documentElement.dataset.theme ?? ""));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <div role="group" aria-label="Colour theme" className="fixed bottom-4 right-4 z-40 flex items-center gap-1 rounded-full border border-line-2 bg-canvas/85 p-1.5 backdrop-blur-xl">
      {themes.map((t) => (
        <button
          key={t.name}
          type="button"
          aria-label={`${t.name} theme`}
          aria-pressed={theme === t.id}
          title={t.name}
          onClick={() => {
            setTheme(t.id);
            applyTheme(t.id);
          }}
          className={cn("flex h-9 w-9 items-center justify-center rounded-full border-2 transition-colors", theme === t.id ? "border-white" : "border-transparent hover:border-white/40")}
        >
          <span aria-hidden="true" className="h-6 w-6 rounded-full" style={{ background: t.swatch }} />
        </button>
      ))}
    </div>
  );
}
