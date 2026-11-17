import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FaCheck } from "react-icons/fa";

const CONFETTI_COLORS = ["#2f2d78", "#f6881f", "#22c55e", "#facc15", "#ec4899", "#38bdf8"];

/** Lightweight canvas confetti: bursts from both bottom corners plus a top shower. */
const runConfetti = (canvas) => {
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const resize = () => {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const W = () => window.innerWidth;
  const H = () => window.innerHeight;
  const rand = (min, max) => Math.random() * (max - min) + min;

  const makePiece = (x, y, angle, speed) => ({
    x,
    y,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    w: rand(6, 11),
    h: rand(8, 16),
    rot: rand(0, Math.PI * 2),
    vr: rand(-0.25, 0.25),
    tilt: rand(0, Math.PI * 2),
    vt: rand(0.05, 0.15),
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    circle: Math.random() < 0.25,
    life: 0,
  });

  const pieces = [];
  const count = W() < 640 ? 70 : 120;
  for (let i = 0; i < count; i++) {
    // Left corner, shooting up-right
    pieces.push(makePiece(0, H(), rand(-Math.PI / 2.2, -Math.PI / 5), rand(12, 22)));
    // Right corner, shooting up-left
    pieces.push(makePiece(W(), H(), rand(-Math.PI + Math.PI / 5, -Math.PI + Math.PI / 2.2), rand(12, 22)));
  }
  for (let i = 0; i < count / 2; i++) {
    pieces.push(makePiece(rand(0, W()), rand(-H() * 0.4, -10), rand(Math.PI / 3, (2 * Math.PI) / 3), rand(1, 3)));
  }

  const gravity = 0.32;
  const drag = 0.985;
  const maxLife = 260; // frames
  let frame;

  const tick = () => {
    ctx.clearRect(0, 0, W(), H());
    let alive = 0;
    for (const p of pieces) {
      p.life++;
      if (p.life > maxLife || p.y > H() + 40) continue;
      alive++;
      p.vx *= drag;
      p.vy = p.vy * drag + gravity;
      p.x += p.vx + Math.sin(p.tilt) * 0.6;
      p.y += p.vy;
      p.rot += p.vr;
      p.tilt += p.vt;

      const fade = p.life > maxLife - 60 ? (maxLife - p.life) / 60 : 1;
      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.circle) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // scaleY with cos(tilt) gives the "flipping paper" look
        ctx.scale(1, Math.cos(p.tilt));
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }
      ctx.restore();
    }
    if (alive > 0) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
};

/**
 * Success popup with confetti.
 * Props: open, onClose, title, message (string or node), details (optional node)
 */
const ThankYouModal = ({ open, onClose, title, message, details }) => {
  const canvasRef = useRef(null);
  const okRef = useRef(null);

  // Confetti, scroll lock, Esc to close, focus the OK button
  useEffect(() => {
    if (!open) return undefined;

    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const stopConfetti = !reduceMotion && canvasRef.current ? runConfetti(canvasRef.current) : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const focusTimer = setTimeout(() => okRef.current?.focus(), 50);

    return () => {
      stopConfetti?.();
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  return createPortal(
    <>
      {/* Confetti canvas sits above the dialog but never blocks clicks */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1001] h-full w-full"
        style={{ display: open ? "block" : "none" }}
      />
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="thank-you-title"
              className="relative w-full max-w-md rounded-2xl bg-white px-6 py-8 sm:px-8 text-center shadow-2xl"
              initial={{ scale: 0.8, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <motion.div
                className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-100"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 15 }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white">
                  <FaCheck size={26} />
                </div>
              </motion.div>

              <h2 id="thank-you-title" className="text-2xl font-bold text-primary mb-3">
                {title}
              </h2>
              <p className="text-gray-600 leading-relaxed">{message}</p>

              {details && (
                <div className="mt-5 rounded-xl bg-surface px-4 py-3 text-sm text-left text-gray-700 space-y-1">
                  {details}
                </div>
              )}

              <button
                ref={okRef}
                type="button"
                onClick={onClose}
                className="mt-7 w-full rounded-full bg-primary py-3 px-6 font-semibold text-white shadow-md transition hover:bg-secondary hover:text-black focus:outline-none focus-visible:ring-4 focus-visible:ring-secondary/50"
              >
                OK
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );
};

export default ThankYouModal;
