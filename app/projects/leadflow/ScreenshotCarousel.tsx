
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const screenshots = [
  {
    src: "/images/leadflow/leadflow-frontend.png",
    title: "LeadFlow Frontend Interface",
    caption: "Frontend interface for the LeadFlow application.",
    width: 1847,
    height: 973,
  },
  {
    src: "/images/leadflow/leadflow-inquiry-field.png",
    title: "Lead Inquiry Field",
    caption: "The field where users can submit their lead inquiries.",
    width: 1854,
    height: 959,
  },
  {
    src: "/images/leadflow/leadflow-inquiry-receipt.png",
    title: "Inquiry Receipt",
    caption: "A confirmation of the submitted lead inquiry.",
    width: 1850,
    height: 970,
  },
  {
    src: "/images/leadflow/leadflow-n8n-lead-intake.png",
    title: "Lead Intake Workflow in n8n",
    caption:
      "The n8n workflow that handles incoming lead inquiries, processes them, and sends confirmation emails.",
    width: 1679,
    height: 910,
  },
  {
    src: "/images/leadflow/leadflow-n8n-follow-up.png",
    title: "Follow-up Workflow in n8n",
    caption:
      "The n8n workflow that handles scheduled follow-up emails to leads.",
    width: 1872,
    height: 975,
  },
  {
    src: "/images/leadflow/leadflow-n8n-lead-status-management.png",
    title: "Lead Status Management Workflow in n8n",
    caption:
      "The n8n workflow that manages and updates the status of each lead.",
    width: 1688,
    height: 922,
  },
  {
    src: "/images/leadflow/leadflow-n8n-error-monitoring.png",
    title: "Error Monitoring Workflow in n8n",
    caption:
      "The n8n workflow that monitors and logs errors in the automation process and sends email notification to the internal team.",
    width: 1686,
    height: 927,
  },
];

export default function ScreenshotCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [selectedScreenshot, setSelectedScreenshot] = useState<
    (typeof screenshots)[number] | null
  >(null);

  const scrollCarousel = (direction: "left" | "right") => {
    if (!carouselRef.current) return;

    const firstCard = carouselRef.current.querySelector("article");

    const scrollAmount = firstCard
      ? firstCard.clientWidth + 20
      : carouselRef.current.clientWidth;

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
      <div className="screenshot-carousel w-full">
        {/* Screenshot Carousel */}
        <div className="relative w-full">
          <div
            ref={carouselRef}
            className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
          >
            {screenshots.map((screenshot) => (
              <article
                key={screenshot.title}
                className="w-full shrink-0 snap-start"
              >
                <button
                  type="button"
                  onClick={() => setSelectedScreenshot(screenshot)}
                  aria-label={`View full screenshot: ${screenshot.title}`}
                  className="screenshot-carousel-preview-trigger group block w-full cursor-zoom-in text-left"
                >
                  <div
                    className="screenshot-carousel-preview-frame relative w-full overflow-hidden rounded-2xl border border-border-color bg-card-bg"
                    style={{ aspectRatio: screenshot.width / screenshot.height }}
                  >
                    <Image
                      src={screenshot.src}
                      alt={screenshot.title}
                      fill
                      sizes="100vw"
                      className="screenshot-carousel-preview-image object-contain"
                    />

                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/20">
                      <span className="rounded-full bg-black/70 px-4 py-2 text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span aria-hidden="true">⌕</span> View full image
                      </span>
                    </div>
                  </div>
                </button>

                <h3 className="mt-4 text-base font-semibold text-primary-text">
                  {screenshot.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                  {screenshot.caption}
                </p>
              </article>
            ))}
          </div>

          {/* Previous Button */}
          <button
            type="button"
            onClick={() => scrollCarousel("left")}
            aria-label="Previous screenshot"
            className="screenshot-carousel-previous-button absolute left-3 top-[calc((100%-4rem)/2)] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-xl text-white shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/80 md:left-5 md:h-12 md:w-12"
          >
            ←
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={() => scrollCarousel("right")}
            aria-label="Next screenshot"
            className="screenshot-carousel-next-button absolute right-3 top-[calc((100%-4rem)/2)] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-xl text-white shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/80 md:right-5 md:h-12 md:w-12"
          >
            →
          </button>
        </div>

        <p className="mt-2 text-xs text-secondary-text">
          Use the arrows to explore screenshots one at a time. Click any
          screenshot to view it in full size.
        </p>
      </div>

      {/* Full-Screen Screenshot Modal */}
      {selectedScreenshot && (
        <div
          className="screenshot-viewer-overlay fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/75 p-4 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedScreenshot.title}
          onClick={() => setSelectedScreenshot(null)}
        >
          <div
            className="screenshot-viewer-content relative flex h-full w-full max-w-7xl flex-col overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="mb-4 flex shrink-0 items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-white md:text-lg">
                  {selectedScreenshot.title}
                </h3>

                <p className="mt-1 text-xs text-white/60 md:text-sm">
                  {selectedScreenshot.caption}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedScreenshot(null)}
                aria-label="Close full-screen screenshot"
                className="screenshot-viewer-close-button flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white transition-colors hover:bg-white/20"
              >
                ×
              </button>
            </div>

            {/* Full Image */}
            <div className="screenshot-viewer-image-frame relative flex min-h-0 max-h-[75vh] flex-1 items-center justify-center overflow-hidden rounded-xl">
              <Image
                src={selectedScreenshot.src}
                alt={selectedScreenshot.title}
                width={selectedScreenshot.width}
                height={selectedScreenshot.height}
                sizes="100vw"
                className="screenshot-viewer-image h-auto max-h-full w-auto max-w-full object-contain"
              />
            </div>

            <p className="mt-3 shrink-0 text-center text-xs text-white/50">
              Click outside the image or press Escape to close.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
