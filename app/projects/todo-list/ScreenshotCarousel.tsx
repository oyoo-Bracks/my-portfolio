
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const screenshots = [
  {
    src: "/images/todo-list/home.png",
    title: "Main Task Dashboard",
    caption: "The main interface for viewing and managing personal tasks.",
  },
  {
    src: "/images/todo-list/adding-task.png",
    title: "Adding a Task",
    caption: "Create new tasks and add them to the task list.",
  },
  {
    src: "/images/todo-list/edit-task.png",
    title: "Editing a Task",
    caption: "Modify existing tasks to keep task information up to date.",
  },
  {
    src: "/images/todo-list/filtering1.png",
    title: "Completed Tasks",
    caption: "View tasks that have been marked as completed.",
  },
  {
    src: "/images/todo-list/filtering2.png",
    title: "Incomplete Tasks",
    caption: "View tasks that are yet to be completed.",
  },
  {
    src: "/images/todo-list/sorting2.png",
    title: "Task Sorting (Oldest to Newest)",
    caption:
      "Sort tasks from oldest to newest or newest to oldest based on their creation date.",
  },
  {
    src: "/images/todo-list/sorting1.png",
    title: "Task Sorting (Newest to Oldest)",
    caption:
      "Sort tasks from newest to oldest or oldest to newest based on their creation date.",
  },
  {
    src: "/images/todo-list/login.png",
    title: "Login Page",
    caption:
      "The login interface where registered users can access their task lists.",
  },
  {
    src: "/images/todo-list/signup.png",
    title: "Sign Up Page",
    caption:
      "New users can create an account by providing their display name, username, email, and password.",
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
      if (event.key === "Escape") setIsModalOpen(false);
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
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
      <div className="w-full">
        <div className="relative overflow-hidden rounded-2xl border border-border-color bg-card-bg">
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="relative block aspect-video w-full cursor-zoom-in"
            aria-label={`View ${currentScreenshot.title} fullscreen`}
          >
            <Image
              src={currentScreenshot.src}
              alt={currentScreenshot.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous screenshot"
            className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-2xl text-white shadow-lg backdrop-blur-sm transition hover:bg-black/80"
          >
            <span aria-hidden="true">‹</span>
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={showNext}
            aria-label="Next screenshot"
            className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-2xl text-white shadow-lg backdrop-blur-sm transition hover:bg-black/80"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md md:p-8"
          onClick={() => setIsModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen screenshot viewer"
        >
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            aria-label="Close fullscreen viewer"
            className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20"
          >
            ×
          </button>

          <div
            className="relative flex h-full w-full max-w-7xl flex-col items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative h-[75vh] w-full">
              <Image
                src={currentScreenshot.src}
                alt={currentScreenshot.title}
                fill
                sizes="100vw"
                className="object-contain"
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
