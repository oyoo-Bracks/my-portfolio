
"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const screenshots = [
  {
    src: "/images/boxime/home.png",
    title: "Home Page",
    caption:
      "The main interface for exploring anime and navigating the application.",
    width: 1870,
    height: 959,
  },
  {
    src: "/images/boxime/home2.png",
    title: "Home - Search and Filter",
    caption:
      "Browse and discover anime using information retrieved from the AniList GraphQL API.",
    width: 1869,
    height: 965,
  },
  {
    src: "/images/boxime/watchlistPage.png",
    title: "Watchlist Page",
    caption:
      "Watchlist page where users can view and manage their saved anime lists.",
    width: 1871,
    height: 962,
  },
  {
    src: "/images/boxime/watchlistPageAnilistMode.png",
    title: "Watchlist Page - AniList Mode",
    caption:
      "AniList Mode of the watchlist page where users can search and add anime to their watchlists.",
    width: 1867,
    height: 964,
  },
  {
    src: "/images/boxime/modal.png",
    title: "Adding Anime to Watchlist",
    caption: "Modal for adding anime to the user's watchlist.",
    width: 1867,
    height: 961,
  },
];

export default function ScreenshotCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);

  const [selectedScreenshot, setSelectedScreenshot] = useState<
    (typeof screenshots)[number] | null
  >(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const closeModal = useCallback(() => {
    setSelectedScreenshot(null);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const scrollAmount = carouselRef.current.clientWidth;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    carouselRef.current.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const updateActiveIndex = () => {
    const track = carouselRef.current;
    if (!track) return;

    const slides = Array.from(track.children) as HTMLElement[];
    const nearestIndex = slides.reduce(
      (nearest, slide, index) => {
        const distance = Math.abs(
          slide.offsetLeft - track.scrollLeft,
        );

        return distance < nearest.distance ? { index, distance } : nearest;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    );

    setActiveIndex(nearestIndex.index);
  };

  useEffect(() => {
    if (!selectedScreenshot) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeModal();
      }

      if (event.key === "Tab" && modalRef.current) {
        const focusableElements = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        );

        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeModal, selectedScreenshot]);

  // Disable background scrolling while the modal is open.
  useEffect(() => {
    if (!selectedScreenshot) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedScreenshot]);

  return (
    <>
      <div className="screenshot-carousel boxime-screenshot-section w-full">
        {/* Screenshot Carousel */}
        <div className="boxime-screenshot-carousel relative w-full">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="boxime-screenshot-instructions text-xs text-secondary-text">
              Use the arrows or swipe to explore screenshots.
            </p>
            <p
              className="boxime-screenshot-counter shrink-0 text-xs font-medium text-primary-accent"
              aria-live="polite"
              aria-atomic="true"
            >
              Screenshot {activeIndex + 1} of {screenshots.length}
            </p>
          </div>

          {/* Screenshot Container */}
          <div
            ref={carouselRef}
            className="boxime-screenshot-track flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
            onScroll={updateActiveIndex}
          >
            {screenshots.map((screenshot, index) => (
              <article
                key={screenshot.title}
                className="boxime-screenshot-slide w-full shrink-0 snap-start"
              >
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelectedScreenshot(screenshot);
                  }}
                  aria-label={`View full screenshot: ${screenshot.title}`}
                  className="screenshot-carousel-preview-trigger boxime-screenshot-trigger group block w-full cursor-zoom-in text-left"
                >
                  <div
                    className="screenshot-carousel-preview-frame boxime-screenshot-preview relative w-full overflow-hidden rounded-2xl"
                    style={{ aspectRatio: screenshot.width / screenshot.height }}
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.title}
                      fill
                      sizes="100vw"
                      className="screenshot-carousel-preview-image boxime-screenshot-image rounded-2xl object-contain"
                    />

                    <div className="boxime-screenshot-hover-overlay pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-black/0 transition-colors duration-300 motion-reduce:transition-none group-hover:bg-black/20">
                      <span className="boxime-screenshot-hover-label rounded-full bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100">
                        <span aria-hidden="true">⌕</span> View full image
                      </span>
                    </div>
                  </div>
                </button>

                <div className="boxime-screenshot-caption mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="boxime-screenshot-title text-lg font-semibold text-primary-text">
                      {screenshot.title}
                    </h3>

                    <p className="boxime-screenshot-description mt-1 max-w-2xl text-sm leading-relaxed text-secondary-text">
                      {screenshot.caption}
                    </p>
                  </div>

                  <span className="boxime-screenshot-counter shrink-0 text-sm font-medium text-primary-accent">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(screenshots.length).padStart(2, "0")}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Previous Button */}
          <button
            type="button"
            onClick={() => scrollCarousel("left")}
            aria-label="Previous screenshot"
            disabled={activeIndex === 0}
            className="screenshot-carousel-previous-button boxime-screenshot-prev absolute left-3 top-[calc(50%-1rem)] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-xl text-white shadow-lg backdrop-blur-sm transition-all motion-reduce:transition-none motion-reduce:hover:transform-none hover:scale-105 hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-40 md:left-5 md:h-12 md:w-12"
          >
            ←
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={() => scrollCarousel("right")}
            aria-label="Next screenshot"
            disabled={activeIndex === screenshots.length - 1}
            className="screenshot-carousel-next-button boxime-screenshot-next absolute right-3 top-[calc(50%-1rem)] z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-xl text-white shadow-lg backdrop-blur-sm transition-all motion-reduce:transition-none motion-reduce:hover:transform-none hover:scale-105 hover:bg-black/80 disabled:cursor-not-allowed disabled:opacity-40 md:right-5 md:h-12 md:w-12"
          >
            →
          </button>
        </div>
      </div>

      {/* Full-Screen Screenshot Modal */}
      {selectedScreenshot && (
        <div
          ref={modalRef}
          className="screenshot-viewer-overlay boxime-screenshot-modal fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/75 p-4 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedScreenshot.title}
          onClick={closeModal}
        >
          <div
            className="screenshot-viewer-content boxime-screenshot-modal-content relative flex h-full w-full max-w-7xl flex-col overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="boxime-screenshot-modal-header mb-4 flex shrink-0 items-center justify-between gap-4">
              <div>
                <h3 className="boxime-screenshot-modal-title text-base font-semibold text-white md:text-lg">
                  {selectedScreenshot.title}
                </h3>

                <p className="boxime-screenshot-modal-description mt-1 text-xs text-white/60 md:text-sm">
                  {selectedScreenshot.caption}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close full-screen screenshot"
                className="screenshot-viewer-close-button boxime-screenshot-modal-close flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none"
              >
                ×
              </button>
            </div>

            {/* Full Image */}
            <div className="screenshot-viewer-image-frame boxime-screenshot-modal-image-area relative flex min-h-0 max-h-[75vh] flex-1 items-center justify-center overflow-hidden rounded-xl">
              <Image
                src={selectedScreenshot.src}
                alt={selectedScreenshot.title}
                width={selectedScreenshot.width}
                height={selectedScreenshot.height}
                sizes="100vw"
                className="screenshot-viewer-image boxime-screenshot-modal-image h-auto max-h-full w-auto max-w-full object-contain"
              />
            </div>

            <p className="boxime-screenshot-modal-instructions mt-3 shrink-0 text-center text-xs text-white/50">
              Click outside the image or press Escape to close.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
