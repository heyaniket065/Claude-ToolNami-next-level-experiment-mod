import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (progress <= 0.5) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-transparent"
    >
      <div
        className="h-full bg-primary transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll back to top"
      className="ocean-glass fixed bottom-6 left-6 z-30 hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-border text-foreground shadow-soft transition-transform duration-150 hover:-translate-y-0.5 hover:text-primary active:scale-95 cursor-pointer lg:inline-flex"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
    </button>
  );
}
