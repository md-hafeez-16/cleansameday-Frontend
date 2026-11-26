/* eslint-disable react/prop-types */
import { createElement, useEffect, useRef } from "react";

/**
 * Subtle fade-up when content scrolls into view. One IntersectionObserver is
 * shared by every element and each element is unobserved after it appears.
 */
let sharedObserver;

const getObserver = () => {
  if (sharedObserver !== undefined) return sharedObserver;
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    sharedObserver = null;
    return sharedObserver;
  }
  sharedObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        sharedObserver.unobserve(el);
        // Once the entrance has finished, drop the reveal transition so the
        // element's own hover transforms/transitions take over.
        const delay = parseInt(el.style.getPropertyValue("--reveal-delay"), 10) || 0;
        setTimeout(() => el.classList.remove("reveal"), delay + 800);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0 }
  );
  return sharedObserver;
};

// `variant` is accepted (and ignored) for backwards compatibility.
// eslint-disable-next-line no-unused-vars
const Reveal = ({ as = "div", variant, delay = 0, className = "", style, children, ...rest }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = getObserver();
    if (!observer) {
      el.classList.add("is-visible");
      return undefined;
    }
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);

  return createElement(
    as,
    {
      ref,
      className: `reveal ${className}`.trim(),
      style: delay ? { ...style, "--reveal-delay": `${delay}ms` } : style,
      ...rest,
    },
    children
  );
};

export default Reveal;
