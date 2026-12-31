
import Image from "next/image";
import Link from "next/link";

const technologies = [
  "n8n",
  "Google Sheets",
  "Gmail",
  "JavaScript",
  "Webhooks",
];

const screenshots = [
  {
    src: "/images/leadflow/lead-intake.png",
    title: "Lead Intake Workflow",
    caption:
      "Receives incoming inquiries, processes lead information, and stores records in Google Sheets.",
  },
  {
    src: "/images/leadflow/returning-leads.png",
    title: "Returning Lead Processing",
    caption:
      "Identifies existing leads and updates their records when new inquiries arrive.",
  },
  {
    src: "/images/leadflow/follow-up.png",
    title: "Automated Follow-up Workflow",
    caption:
      "Checks lead records and handles scheduled follow-up emails.",
  },
  {
    src: "/images/leadflow/error-handling.png",
    title: "Error Handling Workflow",
    caption:
      "A separate workflow developed to handle and monitor automation errors.",
  },
];

const workflows = [
  {
    number: "01",
    title: "Lead Intake & Processing",
    description:
      "Automatically processes incoming inquiries and organizes lead information without manual data entry.",
    steps: [
      "Receives new lead submissions through a webhook.",
      "Evaluates the lead's budget and assigns a High, Medium, or Low priority.",
      "Checks for existing email addresses to identify returning leads.",
      "Stores and updates lead records in Google Sheets.",
      "Sends an automated confirmation email through Gmail.",
    ],
  },
  {
    number: "02",
    title: "Automated Follow-ups",
    description:
      "Checks stored lead records and sends follow-up emails to eligible leads.",
    steps: [
      "Runs on a scheduled trigger to check lead records.",
      "Reads lead information from Google Sheets.",
      "Evaluates follow-up eligibility and previous follow-up activity.",
      "Sends personalized follow-up emails through Gmail.",
      "Updates the corresponding lead record after follow-up processing.",
    ],
  },
  {
    number: "03",
    title: "Error Handling",
    description:
      "A separate workflow being developed to handle and monitor automation errors.",
    steps: [
      "Uses a dedicated error-handling workflow.",
      "Provides a webhook endpoint for testing error scenarios.",
      "Being developed to improve workflow reliability and troubleshooting.",
    ],
  },
];

const architecture = [
  {
    name: "n8n",
    role: "Automation Engine",
    description:
      "Connects the different services and coordinates the workflow logic, conditions, and automated actions.",
  },
  {
    name: "Google Sheets",
    role: "Lead Management",
    description:
      "Stores lead information, tracks returning inquiries, and serves as the project's lightweight CRM interface.",
  },
  {
    name: "Gmail",
    role: "Email Communication",
    description:
      "Handles automated lead confirmations and personalized follow-up emails.",
  },
];

const highlights = [
  "Webhook-based lead intake",
  "Budget-based lead prioritization",
  "Returning-lead identification",
  "Automated email communication",
  "Google Sheets record management", 
  "Scheduled follow-up processing",
  "Conditional workflow logic",
  "Error-handling workflow development",
];

export default function LeadFlowPage() {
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
            WORKFLOW AUTOMATION
          </p>

          <div className="mb-5 flex flex-wrap items-center gap-3">
            <h1 className="text-4xl font-bold md:text-6xl">
              LeadFlow
            </h1>
          </div>

          <p className="max-w-3xl text-lg leading-relaxed text-secondary-text">
            An automated lead management workflow designed to
            organize incoming inquiries, track returning leads,
            prioritize potential customers, and handle email
            follow-ups using connected automation tools.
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
        </header>

        {/* Overview */}
        <section className="mb-20">
          <h2 className="mb-5 text-2xl font-bold md:text-3xl">
            Project Overview
          </h2>

          <div className="max-w-4xl space-y-4 leading-relaxed text-secondary-text">
            <p>
              LeadFlow is a workflow automation project built with
              n8n, Google Sheets, and Gmail. Its purpose is to
              reduce repetitive lead management tasks by connecting
              inquiry collection, lead organization, and email
              communication into automated workflows.
            </p>

            <p>
              Instead of building a separate CRM dashboard, the
              project uses Google Sheets as its lead management
              interface, while n8n handles the automation behind
              the scenes.
            </p>

            <p>
              The project also explores conditional logic,
              returning-lead detection, scheduled processes, and
              error handling.
            </p>
          </div>
        </section>

        {/* Workflow Screenshots */}
        <section className="mb-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              PROJECT PREVIEW
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Workflow Screenshots
            </h2>

            <p className="mt-4 max-w-2xl text-secondary-text">
              A closer look at the automation workflows built using
              n8n and their connected services.
            </p>
          </div>

          <div className="grid gap-10">
            {screenshots.map((screenshot) => (
              <article key={screenshot.title}>
                <div className="relative min-h-75 overflow-hidden rounded-2xl border border-border-color bg-card-bg md:min-h-125">
                  <Image
                    src={screenshot.src}
                    alt={screenshot.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 1152px"
                    className="object-contain"
                  />
                </div>

                <h3 className="mt-4 text-lg font-semibold text-primary-text">
                  {screenshot.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-secondary-text">
                  {screenshot.caption}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Automation Workflows */}
        <section className="mb-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              HOW IT WORKS
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Automation Workflows
            </h2>
          </div>

          <div className="space-y-8">
            {workflows.map((workflow) => (
              <article
                key={workflow.number}
                className="rounded-2xl border border-border-color bg-card-bg p-6 md:p-8"
              >
                <div className="mb-5 flex items-start gap-4">
                  <span className="text-2xl font-bold text-primary-accent">
                    {workflow.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-semibold md:text-2xl">
                      {workflow.title}
                    </h3>

                    <p className="mt-2 leading-relaxed text-secondary-text">
                      {workflow.description}
                    </p>
                  </div>
                </div>

                <ol className="ml-4 list-decimal space-y-3 pl-4 text-sm leading-relaxed text-secondary-text marker:text-primary-accent">
                  {workflow.steps.map((step) => (
                    <li key={step} className="pl-2">
                      {step}
                    </li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </section>

        {/* Architecture */}
        <section className="mb-20">
          <div className="mb-10">
            <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
              TOOLS & INTEGRATIONS
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Project Architecture
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {architecture.map((item) => (
              <article
                key={item.name}
                className="rounded-2xl border border-border-color bg-card-bg p-6"
              >
                <h3 className="mb-2 text-xl font-semibold">
                  {item.name}
                </h3>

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
          <h2 className="mb-6 text-2xl font-bold md:text-3xl">
            Technical Highlights
          </h2>

          <div className="grid gap-3 sm:grid-cols-2">
            {highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-center gap-3 rounded-xl border border-border-color bg-muted-bg p-4"
              >
                <span className="text-primary-accent">✦</span>

                <span className="text-sm text-secondary-text">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="mb-20 rounded-2xl border border-border-color bg-card-bg p-6 md:p-8">
          <h2 className="mb-5 text-2xl font-bold">
            {`What I'm Learning`}
          </h2>

          <p className="max-w-3xl leading-relaxed text-secondary-text">
            {`Through LeadFlow, I'm gaining practical experience
            with workflow automation, API-based integrations,
            data processing, conditional logic, and connecting
            different services to build useful automated systems.
            I'm also exploring ways to make workflows more
            reliable through testing and error handling.`}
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
