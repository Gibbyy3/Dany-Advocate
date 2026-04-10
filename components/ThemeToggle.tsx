"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [light, setLight] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem("theme") === "light";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
  }, [light]);

  const toggle = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    window.localStorage.setItem("theme", next ? "light" : "dark");
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className="focus-ring rounded-full border border-[var(--border)] px-3 py-1 text-xs text-muted transition hover:border-gold hover:text-foreground"
      aria-label="Toggle color theme"
    >
      {light ? "Dark Mode" : "Light Mode"}
    </button>
  );
}
