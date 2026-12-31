import Link from "next/link";

export default function BoximePage() {
  return (
    <main className="min-h-screen">
      {/* Back to Projects */}
      <Link href="/#projects">
        ← Back to Projects
      </Link>

      {/* Project Header */}
      <section>
        <p>FULL-STACK WEB APPLICATION</p>

        <h1>Boxime</h1>

        <p>
          An anime watchlist application that helps users discover anime,
          manage their watchlists, and track their viewing progress.
        </p>
      </section>

      {/* Project Overview */}
      <section>
        <h2>Project Overview</h2>

        <p>
          Boxime is a full-stack web application built to provide users
          with a convenient way to organize and keep track of the anime
          they watch.
        </p>
      </section>
    </main>
  );
}