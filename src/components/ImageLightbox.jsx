/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

/**
 * Fullscreen swipeable image viewer.
 * images: [{ url, alt, caption? }]
 */
const ImageLightbox = ({ images, initialIndex, onClose }) => {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const scrollToIndex = (index) => {
    const container = scrollRef.current;
    if (!container) return;
    const next = Math.max(0, Math.min(index, images.length - 1));
    container.scrollTo({
      left: next * container.clientWidth,
      behavior: "smooth",
    });
    setActiveIndex(next);
  };

  const goPrev = () => scrollToIndex(activeIndex - 1);
  const goNext = () => scrollToIndex(activeIndex + 1);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, activeIndex, images.length]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const slide = container.children[initialIndex];
    if (slide) {
      slide.scrollIntoView({ inline: "start", block: "nearest" });
    }
    setActiveIndex(initialIndex);
  }, [initialIndex]);

  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container || !container.clientWidth) return;
    const index = Math.round(container.scrollLeft / container.clientWidth);
    setActiveIndex(index);
  };

  const caption = images[activeIndex]?.caption;

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
    >
      <div className="flex shrink-0 items-center justify-between px-4 py-4 md:px-6">
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/80">
          {activeIndex + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-secondary hover:text-ink"
        >
          <FaTimes className="text-lg" />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        {activeIndex > 0 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-primary md:left-6"
          >
            <FaChevronLeft />
          </button>
        )}

        {activeIndex < images.length - 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white hover:text-primary md:right-6"
          >
            <FaChevronRight />
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar flex h-full touch-pan-x snap-x snap-mandatory overflow-x-auto scroll-smooth"
        >
          {images.map((image, i) => (
            <div
              key={image.url + i}
              className="flex h-full min-w-full snap-center items-center justify-center px-4 pb-8"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="max-h-[calc(100vh-8rem)] max-w-full select-none rounded-2xl object-contain shadow-2xl"
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      <p className="shrink-0 pb-5 text-center text-sm text-white/60">
        {caption || "Use arrows, swipe, or scroll to view all images"}
      </p>
    </div>,
    document.body
  );
};

export default ImageLightbox;
