
const projects = [
  {
    name: "Boxime",
    category: "Full-Stack Web Application",
    description:
      "An anime watchlist application where users can discover anime, manage their watchlists, and keep track of their viewing progress.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    status: "Completed",
  },
  {
    name: "LeadFlow",
    category: "Workflow Automation",
    description:
      "An automated lead management workflow that handles incoming inquiries, tracks returning leads, and sends follow-up emails.",
    technologies: ["n8n", "Google Sheets", "Gmail", "JavaScript"],
    status: "In Progress",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <div className="mb-12">
        <p className="mb-3 text-sm font-medium tracking-widest text-secondary-text">
          MY RECENT WORK
        </p>

        <h2 className="text-3xl font-bold text-primary-text md:text-4xl">
          Featured Projects
        </h2>

        <p className="mt-4 max-w-xl text-secondary-text">
          A collection of projects where I explore development,
          automation, and creative problem-solving.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded-2xl border border-secondary-accent bg-card-bg p-6 transition-colors hover:border-primary-accent"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm text-secondary-text">
                {project.category}
              </span>

              <span className="rounded-full border border-tertiary-accent px-3 py-1 text-xs text-tertiary-accent">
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
                  className="rounded-md bg-elevated px-3 py-1 text-xs text-secondary-accent border border-secondary-accent"
                >
                  {technology}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
