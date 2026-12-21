"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export const THEME_STORAGE_KEY = "24pestcontrol-theme";

/**
 * Switches between the default dark-green brand theme and the plain "white" theme.
 * The choice is stored in localStorage and applied before paint by the inline script in app/layout.tsx.
 */
export default function ThemeToggle() {
  const [isWhite, setIsWhite] = useState(false);

  useEffect(() => {
    setIsWhite(document.documentElement.dataset.siteTheme === "white");
  }, []);

  const toggle = () => {
    const next = !isWhite;
    setIsWhite(next);
    if (next) document.documentElement.dataset.siteTheme = "white";
    else delete document.documentElement.dataset.siteTheme;
    try {
      if (next) localStorage.setItem(THEME_STORAGE_KEY, "white");
      else localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Storage can be blocked (private mode); the theme still applies for this page view.
    }
  };

  const label = isWhite ? "Switch to green mode" : "Switch to light mode";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={!isWhite}
      title={label}
      className="inline-flex h-10 shrink-0 items-center rounded-full border border-[#063B00]/20 bg-white p-1 text-[#063B00] shadow-sm transition hover:border-[#90B800] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#063B00]"
    >
      <span aria-hidden="true" className={`relative flex h-7 w-14 items-center justify-between rounded-full px-1.5 transition-colors ${isWhite ? "bg-[#E1E100]" : "bg-[#063B00]"}`}>
        <Moon size={13} className={isWhite ? "text-[#063B00]" : "text-[#E1E100]"} aria-hidden="true" />
        <Sun size={13} className={isWhite ? "text-[#063B00]" : "text-white"} aria-hidden="true" />
        <span className={`absolute left-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#063B00] shadow transition-transform duration-200 ${isWhite ? "translate-x-7" : "translate-x-0"}`}>
          {isWhite ? <Sun size={12} aria-hidden="true" /> : <Moon size={12} aria-hidden="true" />}
        </span>
      </span>
    </button>
  );
}
