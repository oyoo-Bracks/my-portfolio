import Image from "next/image";
import Link from "next/link";

type Project = {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  status: string;
  href: string;
  image: string;
  imageAlt: string;
  imageAspectRatio: number;
};

const featuredProjects: Project[] = [
  {
    name: "Boxime",
    category: "Full-Stack Web Application",
    description:
      "An anime watchlist application where users can discover anime, manage their watchlists, and keep track of their viewing progress.",
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    status: "Completed",
    href: "/projects/boxime",
    image: "/images/boxime/home.png",
    imageAlt:
      "The main interface for exploring anime and navigating the application.",
    imageAspectRatio: 1870 / 959,
  },
  {
    name: "LeadFlow",
    category: "Workflow Automation",
    description:
      "An automated lead management workflow that handles incoming inquiries, tracks returning leads, and sends follow-up emails.",
    technologies: ["n8n", "Google Sheets", "Gmail", "JavaScript"],
    status: "Completed",
    href: "/projects/leadflow",
    image: "/images/leadflow/leadflow-frontend.png",
    imageAlt: "Frontend interface for the LeadFlow application.",
    imageAspectRatio: 1847 / 973,
  },
];

const noFrameworkProjects: Project[] = [
  {
    name: "No Framework Budget Tracker",
    category: "Vanilla JavaScript Web Application",
    description:
      "A budget tracking application built using vanilla HTML, CSS, and JavaScript. It allows users to add and manage income and expenses, monitor transactions, and view budget summaries. Features preloaded sample data, with user changes maintained only during the current browser session. Showcases core frontend development skills without relying on JavaScript frameworks.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    href: "/projects/expense-tracker",
    image: "/images/expense-tracker/home.png",
    imageAlt:
      "Overview of the Expense Tracker, displaying budget summaries and expense information.",
    imageAspectRatio: 1874 / 968,
  },
  {
    name: "No Framework Todo List App",
    category: "Vanilla JavaScript Web Application",
    description:
      "A task management application built using vanilla HTML, CSS, and JavaScript. It allows users to create, edit, and delete tasks, mark them as completed, and track their progress. Features sign-in and login functionality, with task data persisted using browser Local Storage. Showcases core frontend development skills without relying on JavaScript frameworks.",
    technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
    status: "Completed",
    href: "/projects/todo-list",
    image: "/images/todo-list/home.png",
    imageAlt: "The main interface for viewing and managing personal tasks.",
    imageAspectRatio: 1872 / 968,
  },
];

function ProjectShowcase({
  project,
  featured,
  reverse,
}: {
  project: Project;
  featured: boolean;
  reverse: boolean;
}) {
  return (
    <article
      className={`grid items-center gap-7 border-b border-border-color py-9 md:grid-cols-2 md:gap-12 ${
        featured ? "md:py-14" : "md:py-10"
      }`}
    >
      <Link
        href={project.href}
        style={{ aspectRatio: project.imageAspectRatio }}
        className={`relative block overflow-hidden rounded-2xl border border-border-color bg-card-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring ${
          reverse ? "md:order-2" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="rounded-2xl object-contain"
        />
      </Link>

      <div className={`min-w-0 ${reverse ? "md:order-1" : ""}`}>
        <p className="mb-3 text-sm text-secondary-text">
          {project.category} <span aria-hidden="true">/</span> {project.status}
        </p>

        <h3
          className={`font-semibold tracking-tight text-primary-text ${
            featured ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
          }`}
        >
          <Link
            href={project.href}
            className="transition-colors hover:text-primary-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
          >
            {project.name}
          </Link>
        </h3>

        <p className="mt-4 max-w-xl leading-relaxed text-secondary-text">
          {project.description}
        </p>

        <p className="mt-5 text-sm leading-relaxed text-secondary-text">
          {project.technologies.join(", ")}
        </p>

        <Link
          href={project.href}
          className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary-accent transition-colors hover:text-secondary-accent"
        >
          View Project Details
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-border-color px-6 py-20 md:py-28"
    >
      <div className="mb-10">
        <h2 className="text-3xl font-semibold tracking-tight text-primary-text md:text-4xl">
          Featured Projects
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-secondary-text">
          A collection of projects where I explore development, automation, and
          creative problem-solving.
        </p>
      </div>

      <div>
        {featuredProjects.map((project, index) => (
          <ProjectShowcase
            key={project.name}
            project={project}
            featured
            reverse={index % 2 === 1}
          />
        ))}
      </div>

      <div className="mb-10 mt-20">
        <h2 className="text-2xl font-semibold tracking-tight text-primary-text md:text-3xl">
          No Framework Projects
        </h2>

        <p className="mt-4 max-w-2xl leading-relaxed text-secondary-text">
          Smaller applications built from scratch using HTML, CSS, and
          JavaScript, focusing on core web development fundamentals without
          relying on frontend frameworks.
        </p>
      </div>

      <div>
        {noFrameworkProjects.map((project, index) => (
          <ProjectShowcase
            key={project.name}
            project={project}
            featured={false}
            reverse={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}
