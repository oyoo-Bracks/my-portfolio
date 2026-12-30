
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
        <p className="mb-3 text-sm font-medium tracking-widest text-stone-400">
          WHAT I WORK WITH
        </p>

        <h2 className="text-3xl font-bold text-stone-100 md:text-4xl">
          Skills & Technologies
        </h2>

        <p className="mt-4 max-w-xl text-stone-400">
          {`Technologies and tools I've worked with through projects,
          experimentation, and continuous learning.`}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-2xl border border-stone-800 bg-[#302E2A] p-6"
          >
            <h3 className="mb-5 text-lg font-semibold text-stone-100">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-stone-700 bg-[#242321] px-4 py-2 text-sm text-stone-300"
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
