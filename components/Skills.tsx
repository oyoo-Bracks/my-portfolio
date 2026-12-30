
const skillGroups = [
  {
    category: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Backend Development",
    skills: ["Node.js", "Express.js", "PHP", "REST APIs"],
  },
  {
    category: "Databases",
    skills: ["PostgreSQL", "SQL"],
  },
  {
    category: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Vercel", "Postman"],
  },
  {
    category: "Workflow Automation",
    skills: ["n8n", "Google Sheets", "Gmail", "JavaScript"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <div className="mb-12">
        <p className="mb-3 text-sm font-medium tracking-widest text-secondary-text">
          WHAT I WORK WITH
        </p>

        <h2 className="text-3xl font-bold text-primary-text md:text-4xl">
          Skills & Technologies
        </h2>

        <p className="mt-4 max-w-xl text-secondary-text">
          {`Technologies and tools I've worked with through projects,
          experimentation, and continuous learning.`}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-secondary-accent bg-card-bg p-6"
          >
            <h3 className="mb-5 text-lg font-semibold text-primary-text">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-secondary-accent bg-elevated px-4 py-2 text-sm text-secondary-accent"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
