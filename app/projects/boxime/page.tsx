
import Link from "next/link";
import ScreenshotCarousel from "./ScreenshotCarousel";

const projectUrl = "https://boxime-anime-api-search-app.onrender.com";
const repositoryUrl = "https://github.com/oyoo-Bracks/Boxime---Anime-API-Search-App";

const technologies = [
  "React",
  "TypeScript",
  "React Router",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "AniList GraphQL API",
];

const features = [
  {
    number: "01",
    title: "Anime Discovery",
    description:
      "Retrieve anime information through the AniList GraphQL API, with support for searching, filtering, sorting, and pagination.",
  },
  {
    number: "02",
    title: "Anime Details",
    description:
      "Display detailed anime information using data provided by AniList, including metadata and related anime.",
  },
  {
    number: "03",
    title: "Personal Watchlists",
    description:
      "Allow users to manage their own anime watchlists and favorites, with personal data stored in PostgreSQL.",
  },
  {
    number: "04",
    title: "Ratings and Reviews",
    description:
      "Keep personal ratings and reviews associated with user accounts and stored in the application's database.",
  },
  {
    number: "05",
    title: "Custom List Ordering",
    description:
      "Maintain user-defined ordering for saved anime instead of relying on the order returned by the external API.",
  },
  {
    number: "06",
    title: "User Authentication",
    description:
      "Use server-managed sessions and browser cookies to support authenticated user access.",
  },
];

const architecture = [
  {
    name: "React + TypeScript",
    role: "Frontend",
    description:
      "Handles the user interface, navigation, and interactions with the application.",
  },
  {
    name: "Node.js + Express.js",
    role: "Backend",
    description:
      "Handles authentication, application logic, and protected operations involving user data.",
  },
  {
    name: "PostgreSQL",
    role: "Database",
    description:
      "Stores user accounts, watchlists, favorites, custom ordering, ratings, and reviews.",
  },
  {
    name: "AniList GraphQL API",
    role: "External API",
    description:
      "Provides anime metadata and discovery capabilities. AniList IDs are used as external identifiers in Boxime.",
  },
];

const technicalHighlights = [
  {
    title: "External API Integration",
    description:
      "Uses GraphQL queries to retrieve anime information from AniList while keeping Boxime's own user data separate from the external service.",
  },
  {
    title: "Independent Data Management",
    description:
      "Stores personal user information and anime-related interactions in PostgreSQL, using AniList IDs to identify external anime records.",
  },
  {
    title: "Server-Managed Authentication",
    description:
      "Uses backend-managed sessions and browser cookies rather than relying solely on frontend authentication state.",
  },
];

export default function BoximePage() {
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
            FULL-STACK WEB APPLICATION
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-bold md:text-6xl">Boxime</h1>
          </div>

          <p className="max-w-3xl text-lg leading-relaxed text-secondary-text">
            An anime discovery and tracking application that combines
            AniList&apos;s anime database with a personal system for managing
            watchlists, favorites, ratings, and reviews.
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

          {/* Project Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-accent px-6 py-3 font-semibold text-main-bg transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:brightness-110 motion-reduce:hover:transform-none"
            >
              Visit Live Website
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-primary-accent px-6 py-3 font-semibold text-primary-accent transition-all duration-300 motion-reduce:transition-none hover:bg-primary-accent hover:text-main-bg"
            >
              View Portfolio Source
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
              Boxime is a full-stack anime discovery and tracking application
              built to bring anime information and personal watchlist
              management together in one place.
            </p>

            <p>
              The application integrates with the AniList GraphQL API to
              retrieve anime information. Rather than relying on AniList to
              manage personal lists, Boxime maintains its own user data using
              a PostgreSQL database.
            </p>

            <p>
              This separation allows the application to manage user-specific
              features such as watchlists, favorites, custom ordering, ratings,
              and reviews independently of the external anime data source.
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
              A closer look at the Boxime interface and its different features.
            </p>
          </div>

          <ScreenshotCarousel />
        </section>

        {/* Key Features */}
        <section className="mb-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              APPLICATION CAPABILITIES
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Key Features
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-border-color bg-card-bg p-6 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:border-primary-accent motion-reduce:hover:transform-none"
              >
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

          <ol className="grid border-y border-border-color md:grid-cols-4">
            {architecture.map((item, index) => (
              <li
                key={item.name}
                className="relative border-b border-border-color px-0 py-6 last:border-b-0 md:border-b-0 md:border-r md:px-5 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <span className="mb-5 block text-xs font-semibold text-primary-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2 text-xl font-semibold">{item.name}</h3>

                <p className="mb-4 text-sm font-medium text-primary-accent">
                  {item.role}
                </p>

                <p className="text-sm leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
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
              LIVE APPLICATION
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Deployment
            </h2>
          </div>

          <div className="rounded-2xl border border-border-color bg-card-bg p-6 md:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="mb-2 text-xl font-semibold">
                  Hosted on Render
                </h3>

                <p className="max-w-xl leading-relaxed text-secondary-text">
                  Boxime is deployed and accessible through its live website
                  hosted on Render.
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
                Open Boxime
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
            Building Boxime helped me understand how different parts of a
            full-stack application work together. It gave me practical
            experience integrating an external GraphQL API, designing backend
            functionality, managing relational data in PostgreSQL, and
            implementing server-managed authentication. It also helped me
            appreciate the importance of keeping external data separate from
            application-owned user information.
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
