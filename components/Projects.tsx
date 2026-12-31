import Link from "next/link";

const projects = [
  {
    name: "Boxime",
    category: "Full-Stack Web Application",
    description:
      "An anime watchlist application where users can discover anime, manage their watchlists, and keep track of their viewing progress.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    status: "Completed",
    href: "/projects/boxime",
  },
  {
    name: "LeadFlow",
    category: "Workflow Automation",
    description:
      "An automated lead management workflow that handles incoming inquiries, tracks returning leads, and sends follow-up emails.",
    technologies: ["n8n", "Google Sheets", "Gmail", "JavaScript"],
    status: "Completed",
    href: "/projects/leadflow",
  },
  {
    name: "No Framework Budget Tracker",
    category: "Vanilla JavaScript Web Application",
    description:
      "A budget tracking application built using vanilla HTML, CSS, and JavaScript. It allows users to add and manage income and expenses, monitor transactions, and view budget summaries. Features preloaded sample data, with user changes maintained only during the current browser session. Showcases core frontend development skills without relying on JavaScript frameworks.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
  },
  {
    name: "No Framework Todo List App",
    category: "Vanilla JavaScript Web Application",
    description:
      "A task management application built using vanilla HTML, CSS, and JavaScript. It allows users to create, edit, and delete tasks, mark them as completed, and track their progress. Features sign-in and login functionality, with task data persisted using browser Local Storage. Showcases core frontend development skills without relying on JavaScript frameworks.",
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    status: "Completed",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="mb-12">
        <p className="mb-3 text-sm font-medium tracking-widest text-secondary-text">
          MY RECENT WORK
        </p>

        <h2 className="text-3xl font-bold text-primary-text md:text-4xl">
          Featured Projects
        </h2>

        <p className="mt-4 max-w-xl text-secondary-text">
          A collection of projects where I explore development, automation, and
          creative problem-solving.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => {
          const card = (
            <article
              className={`h-full rounded-2xl border border-secondary-accent bg-card-bg p-6 transition-all duration-300 hover:border-primary-accent ${
                project.href ? "cursor-pointer hover:-translate-y-1" : ""
              }`}
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="text-sm text-secondary-text">
                  {project.category}
                </span>

                <span className="shrink-0 rounded-full border border-tertiary-accent px-3 py-1 text-xs text-tertiary-accent">
                  {project.status}
                </span>
              </div>

              <h3 className="mb-3 text-2xl font-semibold text-primary-text">
                {project.name}
              </h3>

              <p className="mb-6 leading-relaxed text-secondary-text">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-md border border-secondary-accent bg-elevated px-3 py-1 text-xs text-secondary-accent"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {project.href && (
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary-accent">
                  View Project Details
                  <span aria-hidden="true">→</span>
                </div>
              )}
            </article>
          );

          return project.href ? (
            <Link
              key={project.name}
              href={project.href}
              className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-accent"
            >
              {card}
            </Link>
          ) : (
            <div key={project.name}>{card}</div>
          );
        })}
      </div>
    </section>
  );
}
