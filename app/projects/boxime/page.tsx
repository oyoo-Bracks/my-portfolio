import Image from "next/image";
import Link from "next/link";

const projectUrl = "https://boxime-anime-api-search-app.onrender.com";

const technologies = [
  "React",
  "TypeScript",
  "React Router",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "AniList GraphQL API",
];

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
      "Anilist Mode of the watchlist page where users can search and add anime to their watchlists.",
  },
  {
    src: "/images/boxime/modal.png",
    title: "Adding Anime to Watchlist",
    caption:
      "Modal for adding anime to the user's watchlist.",
  },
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
    title: "Frontend",
    technology: "React + TypeScript",
    description:
      "Handles the user interface, navigation, and interactions with the application.",
  },
  {
    title: "Backend",
    technology: "Node.js + Express.js",
    description:
      "Handles authentication, application logic, and protected operations involving user data.",
  },
  {
    title: "Database",
    technology: "PostgreSQL",
    description:
      "Stores user accounts, watchlists, favorites, custom ordering, ratings, and reviews.",
  },
  {
    title: "External API",
    technology: "AniList GraphQL API",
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
    <main className="min-h-screen bg-main-bg px-6 py-12 text-primary-text md:py-16">
      <div className="mx-auto max-w-6xl">
        {/* Back Navigation */}
        <Link
          href="/#projects"
          className="mb-12 inline-flex items-center gap-2 text-sm text-secondary-text transition-colors hover:text-primary-accent"
        >
          <span aria-hidden="true">←</span>
          Back to Projects
        </Link>

        {/* Project Introduction */}
        <section className="mb-16 md:mb-20">
          <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-primary-accent">
            FULL-STACK WEB APPLICATION
          </p>

          <h1 className="mb-6 text-5xl font-bold tracking-tight md:text-7xl">
            Boxime<span className="text-primary-accent">.</span>
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-secondary-text md:text-xl">
            An anime discovery and tracking application that combines
            AniList&apos;s anime database with a personal system for managing
            watchlists, favorites, ratings, and reviews.
          </p>

          {/* Technologies */}
          <div className="mt-8 flex flex-wrap gap-2">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-border-color bg-card-bg px-4 py-2 text-sm text-secondary-text"
              >
                {technology}
              </span>
            ))}
          </div>

          {/* Live Website Button */}
          <div className="mt-8">
            <a
              href={projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary-accent px-6 py-3 font-semibold text-main-bg transition-all duration-300 hover:-translate-y-1 hover:brightness-110"
            >
              Visit Live Website
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        {/* Screenshot Gallery */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold tracking-widest text-primary-accent">
              APPLICATION PREVIEW
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">Screenshots</h2>

            <p className="mt-3 max-w-2xl leading-relaxed text-secondary-text">
              A closer look at the interface and different parts of Boxime.
            </p>
          </div>

          <div className="grid gap-8">
            {screenshots.map((screenshot, index) => (
              <article key={screenshot.src}>
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-border-color bg-card-bg">
                  <Image
                    src={screenshot.src}
                    alt={screenshot.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 1152px"
                    className="object-cover"
                  />
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">
                      {screenshot.title}
                    </h3>

                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-secondary-text">
                      {screenshot.caption}
                    </p>
                  </div>

                  <span className="text-sm font-medium text-primary-accent">
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(screenshots.length).padStart(2, "0")}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Project Overview */}
        <section className="mb-20 grid gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="mb-3 text-sm font-semibold tracking-widest text-primary-accent">
              THE IDEA
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">Project Overview</h2>
          </div>

          <div className="space-y-5 leading-relaxed text-secondary-text">
            <p>
              Boxime is a full-stack anime discovery and tracking application
              built to bring anime information and personal watchlist management
              together in one place.
            </p>

            <p>
              The application integrates with the AniList GraphQL API to
              retrieve anime information. Rather than relying on AniList to
              manage personal lists, Boxime maintains its own user data using a
              PostgreSQL database.
            </p>

            <p>
              This separation allows the application to manage user-specific
              features such as watchlists, favorites, custom ordering, ratings,
              and reviews independently of the external anime data source.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="mb-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-semibold tracking-widest text-primary-accent">
              APPLICATION CAPABILITIES
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">Key Features</h2>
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

                <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>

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
            <p className="mb-3 text-sm font-semibold tracking-widest text-primary-accent">
              UNDER THE HOOD
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
              Technical Architecture
            </h2>

            <p className="mt-4 max-w-2xl leading-relaxed text-secondary-text">
              Boxime separates its frontend, backend, database, and external
              anime data source to keep application responsibilities organized.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {architecture.map((item, index) => (
              <article
                key={item.title}
                className="rounded-2xl border border-border-color bg-card-bg p-6"
              >
                <span className="mb-4 block text-xs font-semibold tracking-widest text-primary-accent">
                  0{index + 1} / {item.title.toUpperCase()}
                </span>

                <h3 className="mb-2 text-xl font-semibold">
                  {item.technology}
                </h3>

                <p className="text-sm leading-relaxed text-secondary-text">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Deployment */}
        <section className="mb-20">
          <div className="mb-8">
            <p className="mb-3 text-sm font-semibold tracking-widest text-primary-accent">
              LIVE APPLICATION
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">Deployment</h2>
          </div>

          <div className="rounded-2xl border border-border-color bg-card-bg p-6 md:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="mb-2 text-xl font-semibold">Hosted on Render</h3>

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

        {/* Technical Highlights */}
        <section className="mb-20 grid gap-8 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="mb-3 text-sm font-semibold tracking-widest text-primary-accent">
              WHAT MAKES IT INTERESTING
            </p>

            <h2 className="text-3xl font-bold md:text-4xl">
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

        {/* Learning Outcomes */}
        <section className="rounded-2xl border border-border-color bg-card-bg p-8 md:p-12">
          <p className="mb-3 text-sm font-semibold tracking-widest text-primary-accent">
            REFLECTION
          </p>

          <h2 className="mb-5 text-3xl font-bold md:text-4xl">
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

        {/* Bottom Navigation */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-medium text-primary-accent transition-colors hover:text-secondary-accent"
          >
            ← Back to all projects
          </Link>

          <a
            href={projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-primary-accent transition-colors hover:text-secondary-accent"
          >
            Visit Live Website ↗
          </a>
        </div>
      </div>
    </main>
  );
}
