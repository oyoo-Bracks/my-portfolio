
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl border-t border-border-color px-6 py-20 md:py-28"
    >
      <div className="grid items-start gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <h2 className="mb-8 text-3xl font-semibold tracking-tight text-primary-text md:text-4xl">
            More Than Just Code.
          </h2>

          <p className="mb-5 max-w-2xl leading-relaxed text-secondary-text">
            {`I'm a Computer Engineering Technology graduate who enjoys
            bringing ideas to life through code. I like understanding
            how things work, experimenting with different technologies,
            and turning what I learn into practical projects.`}
          </p>

          <p className="mb-5 max-w-2xl leading-relaxed text-secondary-text">
            {`So far, I've explored both frontend and backend development,
            built applications that work with databases, and started
            experimenting with workflow automation. I enjoy figuring
            out how different pieces fit together, from designing an
            interface to making the functionality behind it work.`}
          </p>

          <p className="max-w-2xl leading-relaxed text-secondary-text">
            Beyond development, I also enjoy illustration and visual
            design. That creative side influences how I approach my
            projects: I care not only about making things work, but
            also about how people experience them.
          </p>
        </div>

        <div className="flex items-center justify-center gap-5 md:justify-end">
          <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-full border border-border-color bg-card-bg">
            <Image
              src="/images/profile.jpg"
              alt="My profile photo"
              fill
              sizes="128px"
              className="object-contain"
            />
          </div>

          <div>
            <p className="text-lg font-medium text-primary-text">
              Creativity meets technology
            </p>
            <p className="mt-1 text-sm text-secondary-text">
              Code, design, ideas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
