
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-main-bg">
      <Navbar />

      <section
        id="home"
        className="mx-auto grid min-h-[70svh] max-w-6xl items-center justify-items-center gap-10 px-6 py-20 text-center md:py-28"
      >
        <div className="w-full">
          <p className="mb-6 text-sm font-medium text-primary-accent">
            Computer Engineering Technology graduate
          </p>

          <h1 className="mx-auto max-w-4xl text-5xl font-medium leading-[0.98] tracking-[-0.04em] text-primary-text sm:text-6xl lg:text-7xl">
            Hi, I&apos;m Lacerna.
          </h1>
        </div>

        <div className="w-full max-w-lg">
          <p className="text-base leading-relaxed text-secondary-text md:text-lg">
            I build web applications, explore new technologies, and
            turn ideas into functional digital solutions through
            development and creativity.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center rounded-xl bg-primary-accent px-5 font-semibold text-main-bg transition-colors hover:bg-secondary-accent"
            >
              Explore My Projects
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-lg px-3 font-medium text-primary-accent underline decoration-border-color underline-offset-8 transition-colors hover:bg-card-bg hover:text-secondary-accent"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
