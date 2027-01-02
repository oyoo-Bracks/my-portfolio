
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const screenshots = [
  {
    src: "/images/expense-tracker/home.png",
    title: "Main Dashboard",
    caption:
      "Overview of the Expense Tracker, displaying budget summaries and expense information.",
    width: 1874,
    height: 968,
  },
  {
    src: "/images/expense-tracker/add-budget.png",
    title: "Adding a New Budget",
    caption: "Manage budgets by creating new budget records.",
    width: 1872,
    height: 973,
  },
  {
    src: "/images/expense-tracker/add-expense.png",
    title: "Adding a New Expense",
    caption: "Create new expenses or modify existing expense information.",
    width: 1872,
    height: 971,
  },
  {
    src: "/images/expense-tracker/sorting-1.png",
    title: "Expense Sorting (Least expensive first)",
    caption:
      "Toggle sorting of expense records to display the least expensive transactions first.",
    width: 1872,
    height: 971,
  },
  {
    src: "/images/expense-tracker/sorting-2.png",
    title: "Expense Sorting (Most expensive first)",
    caption:
      "Toggle sorting of expense records to display the most expensive transactions first.",
    width: 1870,
    height: 971,
  },
  {
    src: "/images/expense-tracker/filtering.png",
    title: "Expense Filtering (Based on category)",
    caption:
      "Filter expense records based on selected categories to view specific types of expenses.",
    width: 1874,
    height: 970,
  },
];

export default function ScreenshotCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentScreenshot = screenshots[activeIndex];

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? screenshots.length - 1 : current - 1,
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === screenshots.length - 1 ? 0 : current + 1,
    );
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  return (
    <>
      {/* Screenshot Carousel */}
      <div className="screenshot-carousel w-full">
        <div className="screenshot-carousel-preview-frame relative overflow-hidden rounded-2xl border border-border-color bg-card-bg">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            style={{ aspectRatio: currentScreenshot.width / currentScreenshot.height }}
            className="screenshot-carousel-preview-trigger relative block w-full cursor-zoom-in"
            aria-label={`View ${currentScreenshot.title} fullscreen`}
          >
            <Image
              src={currentScreenshot.src}
              alt={currentScreenshot.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="screenshot-carousel-preview-image object-contain"
            />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous screenshot"
            className="screenshot-carousel-previous-button absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-2xl text-white shadow-lg backdrop-blur-sm transition hover:bg-black/80"
          >
            <span aria-hidden="true">‹</span>
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={showNext}
            aria-label="Next screenshot"
            className="screenshot-carousel-next-button absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-2xl text-white shadow-lg backdrop-blur-sm transition hover:bg-black/80"
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>

        {/* Screenshot Information */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-primary-text">
              {currentScreenshot.title}
            </h3>

            <p className="mt-1 text-sm leading-relaxed text-secondary-text">
              {currentScreenshot.caption}
            </p>
          </div>

          <span className="shrink-0 text-sm text-secondary-text">
            {activeIndex + 1} / {screenshots.length}
          </span>
        </div>

        {/* Screenshot Indicators */}
        <div className="mt-5 flex justify-center gap-2">
          {screenshots.map((screenshot, index) => (
            <button
              key={screenshot.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to screenshot ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? "w-8 bg-primary-accent"
                  : "w-2 bg-tertiary-accent/50 hover:bg-tertiary-accent"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isModalOpen && (
        <div
          className="screenshot-viewer-overlay fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/75 p-4 backdrop-blur-md md:p-8"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen screenshot viewer"
        >
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            aria-label="Close fullscreen viewer"
            className="screenshot-viewer-close-button absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20"
          >
            ×
          </button>

          <div
            className="screenshot-viewer-content relative flex h-full w-full max-w-7xl flex-col items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="screenshot-viewer-image-frame relative flex h-[75vh] w-full items-center justify-center overflow-hidden rounded-xl">
              <Image
                src={currentScreenshot.src}
                alt={currentScreenshot.title}
                width={currentScreenshot.width}
                height={currentScreenshot.height}
                sizes="100vw"
                className="screenshot-viewer-image h-auto max-h-full w-auto max-w-full object-contain"
              />
            </div>

            {/* Previous Button */}
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous screenshot"
              className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition hover:bg-white/20 md:left-4"
            >
              ‹
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={showNext}
              aria-label="Next screenshot"
              className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition hover:bg-white/20 md:right-4"
            >
              ›
            </button>

            <div className="mt-5 text-center">
              <h3 className="text-lg font-semibold text-white">
                {currentScreenshot.title}
              </h3>

              <p className="mt-1 text-sm text-white/60">
                {activeIndex + 1} / {screenshots.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
