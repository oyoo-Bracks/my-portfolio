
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

      {/* Hero Section */}
      <section
        id="home"
        className="relative flex min-h-[85vh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
      >
        {/* Decorative Background Elements */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-accent/10 blur-[100px]" />

        <div className="relative z-10">
          <p className="mb-5 text-sm font-semibold tracking-[0.25em] text-primary-accent">
            COMPUTER ENGINEERING TECHNOLOGY GRADUATE
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight text-primary-text sm:text-6xl md:text-7xl">
            Building Ideas
            <br />
            Into{" "}
            <span className="text-primary-accent">
              Digital Experiences.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-secondary-text md:text-lg">
            I build web applications, explore new technologies, and
            turn ideas into functional digital solutions through
            development and creativity.
          </p>

          <div className="mt-10 flex w-full flex-col justify-center gap-4 sm:w-auto sm:flex-row">
            <a
              href="#projects"
              className="w-full rounded-lg bg-primary-accent px-7 py-3.5 text-center font-semibold text-main-bg transition-all duration-300 hover:-translate-y-1 hover:brightness-110 sm:w-auto"
            >
              Explore My Projects
            </a>

            <a
              href="#contact"
              className="w-full rounded-lg border border-tertiary-accent px-7 py-3.5 text-center font-semibold text-tertiary-accent transition-all duration-300 hover:-translate-y-1 hover:bg-tertiary-accent hover:text-main-bg sm:w-auto"
            >
              Get In Touch
            </a>
          </div>

          <div className="mt-16 flex items-center justify-center gap-3 text-xs tracking-widest text-secondary-text">
            <span className="h-px w-8 bg-tertiary-accent/60" />
            SCROLL TO EXPLORE
            <span className="h-px w-8 bg-tertiary-accent/60" />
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
