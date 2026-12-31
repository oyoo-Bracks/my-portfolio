
import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 py-16 md:py-24"
    >
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* About Text */}
        <div>
          <p className="mb-3 text-sm font-medium tracking-widest text-primary-accent">
            A LITTLE ABOUT ME
          </p>

          <h2 className="mb-6 text-3xl font-bold text-primary-text md:text-4xl">
            More Than Just Code.
          </h2>

          <p className="mb-4 leading-relaxed text-secondary-text">
            {`I'm a Computer Engineering Technology graduate who enjoys
            bringing ideas to life through code. I like understanding
            how things work, experimenting with different technologies,
            and turning what I learn into practical projects.`}
          </p>

          <p className="mb-4 leading-relaxed text-secondary-text">
            {`So far, I've explored both frontend and backend development,
            built applications that work with databases, and started
            experimenting with workflow automation. I enjoy figuring
            out how different pieces fit together, from designing an
            interface to making the functionality behind it work.`}
          </p>

          <p className="leading-relaxed text-secondary-text">
            Beyond development, I also enjoy illustration and visual
            design. That creative side influences how I approach my
            projects: I care not only about making things work, but
            also about how people experience them.
          </p>
        </div>

        {/* Profile and Illustration */}
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row">
          {/* Profile Picture */}
          <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-2xl border border-secondary-accent bg-card-bg">
            <Image
              src="/images/profile.jpg"
              alt="My profile photo"
              fill
              sizes="160px"
              className="object-cover"
            />
          </div>

          {/* Illustration */}
          <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-2xl border border-secondary-accent bg-card-bg p-4 text-center">
            <div>
              <span className="mb-2 block text-3xl">✦</span>
              <p className="text-sm font-medium text-primary-text">
                Creativity meets technology
              </p>
              <p className="mt-1 text-xs text-secondary-text">
                Code · Design · Ideas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
