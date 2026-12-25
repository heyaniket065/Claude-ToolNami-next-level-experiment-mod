import { Moon, Sun } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

import { computeThemeRippleRadius } from "@/lib/site-metrics";
import { applyTheme, STORAGE_KEY } from "@/lib/theme";

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function toggleThemeWithRipple(
  next: "light" | "dark",
  originX: number,
  originY: number,
  commit: (target: "light" | "dark") => void,
) {
  const prefersReduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  const commitAll = () => {
    commit(next);
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  if (typeof document === "undefined" || prefersReduced) {
    commitAll();
    return;
  }

  const endRadius = computeThemeRippleRadius(
    originX,
    originY,
    window.innerWidth,
    window.innerHeight,
  );

  const doc = document as DocumentWithTransition;
  if (typeof doc.startViewTransition === "function") {
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        commitAll();
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${originX}px ${originY}px)`,
              `circle(${endRadius}px at ${originX}px ${originY}px)`,
            ],
          },
          {
            duration: 520,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // Fallback already applied
      });
    return;
  }

  // Fallback expanding circle ripple for browsers without View Transitions API
  const ripple = document.createElement("span");
  ripple.className = "theme-ripple-fallback";
  const diameter = endRadius * 2;
  ripple.style.width = `${diameter}px`;
  ripple.style.height = `${diameter}px`;
  ripple.style.left = `${originX - endRadius}px`;
  ripple.style.top = `${originY - endRadius}px`;
  ripple.style.background =
    next === "dark" ? "oklch(0.185 0.048 256 / 0.85)" : "oklch(0.976 0.012 238 / 0.85)";
  document.body.appendChild(ripple);
  commitAll();
  window.setTimeout(() => ripple.remove(), 560);
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as "light" | "dark" | null;
    const initial =
      stored ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    setTheme(initial);
    applyTheme(initial);
    setMounted(true);
  }, []);

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = theme === "dark" ? "light" : "dark";
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    toggleThemeWithRipple(next, x, y, setTheme);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      data-testid="theme-toggle-btn"
      className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border bg-card/85 text-foreground backdrop-blur-md transition-colors hover:border-primary/40 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-95 cursor-pointer"
    >
      <Sun
        className={`size-[18px] transition-all duration-300 ${
          mounted && theme === "dark" ? "scale-0 -rotate-90 opacity-0" : "scale-100 rotate-0"
        }`}
      />
      <Moon
        className={`absolute size-[18px] transition-all duration-300 ${
          mounted && theme === "dark" ? "scale-100 rotate-0" : "scale-0 rotate-90 opacity-0"
        }`}
      />
      <span className={className} />
    </button>
  );
}
