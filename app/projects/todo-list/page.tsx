import Link from "next/link";
import ScreenshotCarousel from "./ScreenshotCarousel";

const projectUrl = "https://oyoo-bracks.github.io/toDoList_NoFrameWorks/";

export default function TodoListProject() {
  return (
    <main className="min-h-screen bg-main-bg px-6 py-16 text-primary-text">
      <div className="mx-auto max-w-6xl">
        {/* Back Navigation */}
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-secondary-text transition hover:text-primary-accent"
        >
          <span aria-hidden="true">←</span>
          Back to Projects
        </Link>

        {/* Project Header */}
        <header className="mb-16">
          <p className="mb-3 text-sm font-medium tracking-widest text-secondary-text">
            VANILLA JAVASCRIPT WEB APPLICATION
          </p>

          <h1 className="text-4xl font-bold md:text-5xl">
            No Framework Todo List App
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-secondary-text">
            A task management application built from scratch using HTML, CSS,
            and JavaScript. It features user registration, login, task
            management, and persistent data storage using browser Local Storage.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {["HTML", "CSS", "JavaScript", "Local Storage"].map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-secondary-accent bg-elevated px-3 py-1.5 text-sm text-secondary-accent"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-primary-accent px-6 py-3 font-semibold text-main-bg transition hover:-translate-y-1 hover:brightness-110"
            >
              Live Application ↗
            </a>

            <a
              href="https://github.com/oyoo-Bracks/toDoList_NoFrameWorks"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-tertiary-accent px-6 py-3 font-semibold text-tertiary-accent transition hover:-translate-y-1 hover:bg-tertiary-accent hover:text-main-bg"
            >
              GitHub Repository ↗
            </a>
          </div>
        </header>

        {/* Project Overview */}
        <section className="mb-20">
          <h2 className="mb-5 text-2xl font-bold md:text-3xl">
            Project Overview
          </h2>

          <div className="max-w-4xl space-y-4 leading-relaxed text-secondary-text">
            <p>
              The No Framework Todo List App is a task management application
              developed using vanilla web technologies. It allows users to
              create accounts, log in, and manage their own task lists without
              relying on frontend frameworks or external libraries.
            </p>

            <p>
              The application uses browser Local Storage to save user
              information and task data, allowing information to remain
              available after refreshing the page or reopening the browser in
              the same browser profile.
            </p>

            <p>
              This project focuses on practicing core frontend development
              concepts, including DOM manipulation, event handling, JavaScript
              modules, object-oriented programming, and client-side data
              management.
            </p>
          </div>
        </section>

        {/* Application Screenshots */}
        <section className="mb-20">
          <h2 className="mb-8 text-2xl font-bold md:text-3xl">
            Application Screenshots
          </h2>

          <ScreenshotCarousel />
        </section>

        {/* Key Features */}
        <section className="mb-20">
          <h2 className="mb-8 text-2xl font-bold md:text-3xl">Key Features</h2>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "User Registration",
                description:
                  "Create an account by providing a display name, username, email, and password.",
              },
              {
                title: "User Login",
                description:
                  "Access a personal task list using registered username and password credentials.",
              },
              {
                title: "Task Management",
                description:
                  "Create, view, edit, and delete tasks through the application interface.",
              },
              {
                title: "Completion Tracking",
                description:
                  "Mark tasks as completed or incomplete to keep track of task progress.",
              },
              {
                title: "Task Filtering and Sorting",
                description:
                  "Filter tasks by completion status and sort them by date, from newest to oldest or oldest to newest.",
              },
              {
                title: "Persistent Data Storage",
                description:
                  "Save user information and task data in browser Local Storage.",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-border-color bg-card-bg p-6"
              >
                <h3 className="mb-3 text-lg font-semibold">{feature.title}</h3>
                <p className="leading-relaxed text-secondary-text">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Architecture */}
        <section className="mb-20">
          <h2 className="mb-8 text-2xl font-bold md:text-3xl">
            Technical Architecture
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "HTML",
                subtitle: "Structure",
                description:
                  "Defines the application pages, forms, task interface, and content structure.",
              },
              {
                title: "CSS",
                subtitle: "Presentation",
                description:
                  "Handles the visual design, layouts, responsive styling, and interface presentation.",
              },
              {
                title: "JavaScript",
                subtitle: "Application Logic",
                description:
                  "Manages authentication forms, task operations, DOM updates, and Local Storage interactions.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border-color bg-card-bg p-6"
              >
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-primary-accent">
                  {item.subtitle}
                </p>
                <p className="mt-4 leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Highlights */}
        <section className="mb-20">
          <h2 className="mb-8 text-2xl font-bold md:text-3xl">
            Technical Highlights
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Object-Oriented Programming",
                description:
                  "Uses a JavaScript User class to organize user information and initialize individual task collections.",
              },
              {
                title: "JavaScript ES Modules",
                description:
                  "Separates application functionality into reusable JavaScript modules.",
              },
              {
                title: "DOM Manipulation and Event Handling",
                description:
                  "Updates the interface dynamically in response to user interactions and form submissions.",
              },
              {
                title: "Local Storage and JSON",
                description:
                  "Uses JSON serialization and deserialization to persist and retrieve user and task data.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border-color bg-card-bg p-6"
              >
                <h3 className="mb-3 text-lg font-semibold">{item.title}</h3>
                <p className="leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Deployment */}
        <section className="mb-20">
          <h2 className="mb-5 text-2xl font-bold md:text-3xl">Deployment</h2>

          <div className="rounded-2xl border border-border-color bg-card-bg p-6">
            <h3 className="text-lg font-semibold">GitHub Pages</h3>
            <p className="mt-3 leading-relaxed text-secondary-text">
              The application is hosted using GitHub Pages, making it accessible
              through a public URL without requiring a separate application
              server.
            </p>
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex text-sm font-medium text-primary-accent transition hover:underline"
            >
              Visit Live Application ↗
            </a>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="mb-16">
          <h2 className="mb-5 text-2xl font-bold md:text-3xl">
            Learning Outcomes
          </h2>

          <div className="max-w-4xl space-y-4 leading-relaxed text-secondary-text">
            <p>
              This project strengthened my understanding of JavaScript
              fundamentals and how to build an interactive application without
              relying on frontend frameworks.
            </p>

            <p>
              It provided practical experience with client-side authentication
              flows, CRUD operations, object-oriented programming, modular
              JavaScript, DOM manipulation, and browser-based data persistence.
            </p>

            <p>
              It also helped me understand the limitations of client-side
              storage and the importance of proper authentication and secure
              data handling in production applications.
            </p>
          </div>
        </section>

        {/* Back to Projects */}
        <div className="border-t border-border-color pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-accent transition hover:gap-3"
          >
            <span aria-hidden="true">←</span>
            Back to All Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
