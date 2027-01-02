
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
      className="mx-auto max-w-6xl border-t border-border-color px-6 py-20 md:py-28"
    >
      <div className="mb-10">
        <h2 className="text-3xl font-semibold tracking-tight text-primary-text md:text-4xl">
          Skills & Technologies
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-secondary-text">
          {`Technologies and tools I've worked with through projects,
          experimentation, and continuous learning.`}
        </p>
      </div>

      <div className="border-t border-border-color">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="grid gap-3 border-b border-border-color py-5 md:grid-cols-[15rem_1fr] md:gap-8"
          >
            <h3 className="text-sm font-medium text-secondary-text">
              {group.category}
            </h3>

            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {group.skills.map((skill) => (
                <li key={skill} className="text-sm text-primary-text">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
