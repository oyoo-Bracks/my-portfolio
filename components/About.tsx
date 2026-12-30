import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        {/* About Text */}
        <div>
          <p className="mb-3 text-sm font-medium tracking-widest text-secondary-text">
            GET TO KNOW ME
          </p>

          <h2 className="mb-6 text-3xl font-bold text-primary-text md:text-4xl">
            About Me
          </h2>

          <p className="mb-4 leading-relaxed text-secondary-text">
            {`I'm a Computer Engineering Technology graduate with an
            interest in building modern and practical web applications.`}
          </p>

          <p className="leading-relaxed text-secondary-text">
            I enjoy working across frontend and backend development, exploring
            new technologies, and combining technical skills with creativity
            through illustration and design.
          </p>
        </div>

        {/* Profile and Illustration */}
        <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-center">
          {/* Profile Picture */}
          <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-secondary-accent bg-card-bg">
            <Image
              src="/images/profile.jpg"
              alt="Profile photo"
              fill
              className="object-cover saturate-70 contrast-90 brightness-90"
            />
          </div>

          {/* Illustration Placeholder */}
          <div className="flex h-32 w-32 items-center justify-center rounded-2xl border border-secondary-accent bg-card-bg text-center text-sm text-secondary-text">
            Your
            <br />
            Illustration
          </div>
        </div>
      </div>
    </section>
  );
}
