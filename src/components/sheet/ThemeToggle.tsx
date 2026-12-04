"use client";

import { useSyncExternalStore } from "react";

type ThemeToggleProps = {
  toDark: string;
  toLight: string;
};

const dark = () => matchMedia("(prefers-color-scheme: dark)");

function currentTheme() {
  return document.documentElement.dataset.theme ?? (dark().matches ? "dark" : "light");
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const media = dark();
  media.addEventListener("change", onChange);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
  };
}

export default function ThemeToggle({ toDark, toLight }: ThemeToggleProps) {
  // The server snapshot is null: server and first client render stay neutral, then the real theme is read.
  const theme = useSyncExternalStore(subscribe, currentTheme, () => null);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    // Choosing what the OS already prefers goes back to following the system.
    const followsSystem = next === (dark().matches ? "dark" : "light");
    if (followsSystem) delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = next;
    try {
      if (followsSystem) localStorage.removeItem("theme");
      else localStorage.setItem("theme", next);
    } catch {}
    // Each theme-color meta carries a media query. An explicit choice sets both to its paper;
    // following the system restores each to its own value so the browser chrome tracks the OS.
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      const metaDark = meta.getAttribute("media")?.includes("dark");
      const color = followsSystem ? (metaDark ? "#0B1222" : "#F1F1EE") : next === "dark" ? "#0B1222" : "#F1F1EE";
      meta.setAttribute("content", color);
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={theme === "dark" ? toLight : toDark}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
        aria-hidden="true"
        focusable="false"
      >
        {theme === "dark" ? (
          <path d="M7 3.5v-2M7 12.5v-2M3.5 7h-2M12.5 7h-2M4.5 4.5 3.2 3.2M10.5 10.5l1.3 1.3M4.5 9.5l-1.3 1.3M10.5 3.5l1.3-1.3M7 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
        ) : (
          <path d="M11.5 8.5A5 5 0 0 1 5.5 2.5a5 5 0 1 0 6 6Z" />
        )}
      </svg>
    </button>
  );
}
