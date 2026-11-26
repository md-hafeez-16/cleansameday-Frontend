import { useEffect, useRef } from "react";

/**
 * Gentle scroll parallax: moves the element by `speed` × (its distance from the
 * viewport centre). All elements share one passive scroll listener and one
 * requestAnimationFrame per frame; only `transform` is written.
 */
const items = new Set();
let ticking = false;
let listening = false;

const update = () => {
  ticking = false;
  const vh = window.innerHeight;
  items.forEach(({ el, speed }) => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < -200 || rect.top > vh + 200) return;
    const offset = (rect.top + rect.height / 2 - vh / 2) * speed;
    el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  });
};

const onScroll = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(update);
};

export default function useParallax(speed = -0.08) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;

    const entry = { el, speed };
    items.add(entry);
    if (!listening) {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      listening = true;
    }
    onScroll();

    return () => {
      items.delete(entry);
      el.style.transform = "";
      if (!items.size && listening) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        listening = false;
      }
    };
  }, [speed]);

  return ref;
}
