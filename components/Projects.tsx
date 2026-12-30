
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
        <p className="mb-3 text-sm font-medium tracking-widest text-stone-400">
          MY RECENT WORK
        </p>

        <h2 className="text-3xl font-bold text-stone-100 md:text-4xl">
          Featured Projects
        </h2>

        <p className="mt-4 max-w-xl text-stone-400">
          A collection of projects where I explore development,
          automation, and creative problem-solving.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded-2xl border border-stone-800 bg-[#302E2A] p-6 transition-colors hover:border-stone-600"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm text-stone-400">
                {project.category}
              </span>

              <span className="rounded-full border border-stone-700 px-3 py-1 text-xs text-stone-300">
                {project.status}
              </span>
            </div>

            <h3 className="mb-3 text-2xl font-semibold text-stone-100">
              {project.name}
            </h3>

            <p className="mb-6 leading-relaxed text-stone-400">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md bg-stone-800 px-3 py-1 text-xs text-stone-300"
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
