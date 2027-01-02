
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const screenshots = [
  {
    src: "/images/boxime/home.png",
    title: "Home Page",
    caption:
      "The main interface for exploring anime and navigating the application.",
  },
  {
    src: "/images/boxime/home2.png",
    title: "Home - Search and Filter",
    caption:
      "Browse and discover anime using information retrieved from the AniList GraphQL API.",
  },
  {
    src: "/images/boxime/watchlistPage.png",
    title: "Watchlist Page",
    caption:
      "Watchlist page where users can view and manage their saved anime lists.",
  },
  {
    src: "/images/boxime/watchlistPageAnilistMode.png",
    title: "Watchlist Page - AniList Mode",
    caption:
      "AniList Mode of the watchlist page where users can search and add anime to their watchlists.",
  },
  {
    src: "/images/boxime/modal.png",
    title: "Adding Anime to Watchlist",
    caption: "Modal for adding anime to the user's watchlist.",
  },
];

export default function ScreenshotCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [selectedScreenshot, setSelectedScreenshot] = useState<
    (typeof screenshots)[number] | null
  >(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const scrollAmount = carouselRef.current.clientWidth;

    carouselRef.current.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  // Close modal when Escape is pressed.
  useEffect(() => {
    if (!selectedScreenshot) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedScreenshot(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedScreenshot]);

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
      <div className="boxime-screenshot-section w-full">
        {/* Screenshot Carousel */}
        <div className="boxime-screenshot-carousel relative w-full">
          {/* Screenshot Container */}
          <div
            ref={carouselRef}
            className="boxime-screenshot-track flex w-full snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
          >
            {screenshots.map((screenshot, index) => (
              <article
                key={screenshot.title}
                className="boxime-screenshot-slide w-full shrink-0 snap-start"
              >
                <button
                  type="button"
                  onClick={() => setSelectedScreenshot(screenshot)}
                  aria-label={`View full screenshot: ${screenshot.title}`}
                  className="boxime-screenshot-trigger group block w-full cursor-zoom-in text-left"
                >
                  <div className="boxime-screenshot-preview relative flex aspect-16/10 w-full items-center justify-center overflow-hidden rounded-2xl">
                    <div className="boxime-screenshot-image-wrapper relative inline-flex h-full w-fit max-w-full items-center justify-center">
                      <Image
                        src={screenshot.src}
                        alt={screenshot.title}
                        width={1600}
                        height={1000}
                        className="boxime-screenshot-image h-full max-h-full w-auto max-w-full rounded-2xl border border-border-color object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="boxime-screenshot-hover-overlay pointer-events-none absolute inset-0 flex items-center justify-center rounded-2xl bg-black/0 transition-colors duration-300 group-hover:bg-black/20">
                      <span className="boxime-screenshot-hover-label rounded-full bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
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
            className="boxime-screenshot-prev absolute left-3 top-[calc(50%-1rem)] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-xl text-white shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/80 md:left-5 md:h-12 md:w-12"
          >
            ←
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={() => scrollCarousel("right")}
            aria-label="Next screenshot"
            className="boxime-screenshot-next absolute right-3 top-[calc(50%-1rem)] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-xl text-white shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/80 md:right-5 md:h-12 md:w-12"
          >
            →
          </button>
        </div>

        <p className="boxime-screenshot-instructions mt-2 text-xs text-secondary-text">
          Use the arrows to explore screenshots one at a time. Click any
          screenshot to view it in full size.
        </p>
      </div>

      {/* Full-Screen Screenshot Modal */}
      {selectedScreenshot && (
        <div
          className="boxime-screenshot-modal fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#252525]/70 p-4 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedScreenshot.title}
          onClick={() => setSelectedScreenshot(null)}
        >
          <div
            className="boxime-screenshot-modal-content relative flex h-full w-full max-w-7xl flex-col overflow-hidden"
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
                type="button"
                onClick={() => setSelectedScreenshot(null)}
                aria-label="Close full-screen screenshot"
                className="boxime-screenshot-modal-close flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white transition-colors hover:bg-white/20"
              >
                ×
              </button>
            </div>

            {/* Full Image */}
            <div className="boxime-screenshot-modal-image-area relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl">
              <Image
                src={selectedScreenshot.src}
                alt={selectedScreenshot.title}
                width={1920}
                height={1200}
                className="boxime-screenshot-modal-image max-h-full max-w-full rounded-xl border border-border-color object-contain"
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
