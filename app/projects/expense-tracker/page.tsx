
import Link from "next/link";
import ScreenshotCarousel from "./ScreenshotCarousel";

const projectUrl =
  "https://oyoo-bracks.github.io/NoFrameWork_ExpenseTracker/";

const repositoryUrl =
  "https://github.com/oyoo-Bracks/NoFrameWork_ExpenseTracker";

const technologies = ["HTML", "CSS", "JavaScript"];

const features = [
  {
    number: "01",
    title: "Budget Management",
    description:
      "Create, view, edit, and delete sample budgets to demonstrate basic budget management functionality.",
  },
  {
    number: "02",
    title: "Expense Management",
    description:
      "Add, view, edit, and delete sample expense records while exploring transaction management.",
  },
  {
    number: "03",
    title: "Automatic Balance Calculation",
    description:
      "Recalculate remaining budget amounts whenever expenses are added, edited, or deleted.",
  },
  {
    number: "04",
    title: "Expense Categories",
    description:
      "Organize sample expenses into categories to make transactions easier to identify and review.",
  },
  {
    number: "05",
    title: "Expense Sorting and Filtering",
    description:
      "Sort and filter expense records to demonstrate ways of organizing and finding transactions.",
  },
  {
    number: "06",
    title: "Dynamic Interface Updates",
    description:
      "Update displayed budgets, expenses, and balance summaries in response to application changes.",
  },
];

const architecture = [
  {
    name: "HTML",
    role: "Structure",
    description:
      "Defines the application's page structure, content, forms, and interface elements.",
  },
  {
    name: "CSS",
    role: "Presentation",
    description:
      "Handles the application's visual design, layout, styling, and responsive presentation.",
  },
  {
    name: "JavaScript",
    role: "Application Logic",
    description:
      "Handles budget and expense operations, in-memory application state, calculations, DOM manipulation, and interface updates.",
  },
];

const technicalHighlights = [
  {
    title: "In-Memory State Management",
    description:
      "Uses JavaScript objects and variables to manage hardcoded sample data while the application is running. Changes are reflected in the interface but are not permanently saved.",
  },
  {
    title: "CRUD Operations",
    description:
      "Implements create, read, update, and delete operations for budgets and expenses using vanilla JavaScript.",
  },
  {
    title: "Dynamic DOM Manipulation",
    description:
      "Updates displayed information and interface elements in response to changes in application data without requiring a page reload.",
  },
  {
    title: "Automatic Budget Calculations",
    description:
      "Recalculates remaining balances when expenses are created, edited, or deleted, keeping displayed budget information synchronized with the current in-memory data.",
  },
];

export default function ExpenseTrackerPage() {
  return (
    <main className="min-h-screen bg-main-bg px-6 py-16 text-primary-text">
      <div className="mx-auto max-w-6xl">
        {/* Back Navigation */}
        <Link
          href="/#projects"
          className="mb-10 inline-flex items-center gap-2 text-sm text-secondary-text transition-colors hover:text-primary-accent"
        >
          <span aria-hidden="true">←</span>
          Back to Projects
        </Link>

        {/* Project Header */}
        <header className="mb-16">
          <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-primary-accent">
            VANILLA JAVASCRIPT FRONTEND SANDBOX
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-bold md:text-6xl">
              No Framework Expense Tracker
            </h1>
          </div>

          <p className="max-w-3xl text-lg leading-relaxed text-secondary-text">
            A frontend sandbox project built with HTML, CSS, and vanilla
            JavaScript to explore budget and expense management functionality.
            It uses hardcoded sample data to demonstrate CRUD operations,
            expense categorization, and automatic balance calculations
            without a backend or persistent data storage.
          </p>

          {/* Technologies */}
          <div className="mt-8 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-secondary-accent bg-elevated px-3 py-1.5 text-sm text-secondary-accent"
              >
                {technology}
              </span>
            ))}
          </div>

          {/* Project Links */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-accent px-6 py-3 font-semibold text-main-bg transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
            >
              Visit Live Website
              <span aria-hidden="true">↗</span>
            </a>

            <a
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-tertiary-accent px-6 py-3 font-semibold text-tertiary-accent transition-all duration-300 hover:-translate-y-1 hover:bg-tertiary-accent hover:text-main-bg"
            >
              GitHub Repository
              <span aria-hidden="true">↗</span>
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
              No Framework Expense Tracker is a frontend sandbox project
              created to practice building an interactive application using
              vanilla JavaScript. It simulates basic budget and expense
              management through a browser-based interface.
            </p>

            <p>
              The application comes with hardcoded sample data and allows
              users to create, view, edit, and delete budgets and expenses.
              It also demonstrates expense categorization, sorting, filtering,
              and automatic remaining balance calculations.
            </p>

            <p>
              The project was built entirely from scratch using HTML, CSS,
              and vanilla JavaScript. It does not rely on frontend frameworks,
              component libraries, or external JavaScript libraries.
            </p>

            <p>
              All data is managed in memory using JavaScript objects and
              variables. There is no backend, database, or persistent storage,
              so any changes made during a session are lost when the page
              is refreshed.
            </p>

            <p>
              The project focuses on practicing core frontend concepts,
              including DOM manipulation, event handling, application state
              management, and implementing CRUD functionality without
              relying on frameworks or external libraries.
            </p>
          </div>
        </section>

        {/* Application Screenshots */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              PROJECT PREVIEW
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Application Screenshots
            </h2>

            <p className="mt-4 max-w-2xl text-secondary-text">
              A closer look at the Expense Tracker interface and its
              demonstrated budget and expense management features.
            </p>
          </div>

          <ScreenshotCarousel />
        </section>

        {/* Key Features */}
        <section className="mb-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              DEMONSTRATED FUNCTIONALITY
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Key Features
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-border-color bg-card-bg p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-accent"
              >
                <span className="mb-8 block text-sm font-semibold text-primary-accent">
                  {feature.number}
                </span>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-sm leading-relaxed text-secondary-text">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Architecture */}
        <section className="mb-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              TOOLS & TECHNOLOGIES
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Technical Architecture
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {architecture.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-border-color bg-card-bg p-6"
              >
                <h3 className="mb-2 text-xl font-semibold">{item.name}</h3>

                <p className="mb-4 text-sm font-medium text-primary-accent">
                  {item.role}
                </p>

                <p className="text-sm leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Highlights */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              DEVELOPMENT DETAILS
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Technical Highlights
            </h2>
          </div>

          <div className="space-y-6">
            {technicalHighlights.map((item) => (
              <div key={item.title}>
                <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>

                <p className="leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Deployment */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              LIVE DEMONSTRATION
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Deployment
            </h2>
          </div>

          <div className="rounded-2xl border border-border-color bg-card-bg p-6 md:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="mb-2 text-xl font-semibold">
                  Hosted on GitHub Pages
                </h3>

                <p className="max-w-xl leading-relaxed text-secondary-text">
                  The project is hosted on GitHub Pages as a live demonstration
                  of its frontend interface and functionality. It uses sample
                  data and does not provide persistent data storage.
                </p>

                <p className="mt-4 break-all text-sm text-primary-accent">
                  {projectUrl.replace("https://", "")}
                </p>
              </div>

              <a
                href={projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-primary-accent px-6 py-3 font-medium text-primary-accent transition-colors hover:bg-primary-accent hover:text-main-bg"
              >
                Open Live Demo
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="mb-20 rounded-2xl border border-border-color bg-card-bg p-6 md:p-8">
          <h2 className="mb-5 text-2xl font-bold">
            What I Learned
          </h2>

          <p className="max-w-3xl leading-relaxed text-secondary-text">
            Building this project strengthened my understanding of vanilla
            JavaScript and how to create interactive frontend applications
            without relying on frameworks. It gave me practical experience
            managing in-memory application state, implementing CRUD operations,
            manipulating the DOM, and performing calculations based on
            changing data. It also helped me understand the limitations of
            client-side state management and why backend services and
            persistent storage are necessary for real-world applications.
          </p>
        </section>

        {/* Back to Projects */}
        <div className="border-t border-border-color pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-medium text-primary-accent transition-colors hover:text-secondary-accent"
          >
            <span aria-hidden="true">←</span>
            Back to All Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
