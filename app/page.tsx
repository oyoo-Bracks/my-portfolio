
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
        className="mx-auto grid min-h-[78svh] max-w-6xl items-center gap-10 px-6 py-20 md:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"
      >
        <div>
          <p className="mb-6 text-sm font-medium text-primary-accent">
            Computer Engineering Technology graduate
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-primary-text sm:text-6xl lg:text-7xl">
            Building Ideas
            <br />
            Into Digital Experiences.
          </h1>
        </div>

        <div className="max-w-lg lg:ml-auto">
          <p className="text-base leading-relaxed text-secondary-text md:text-lg">
            I build web applications, explore new technologies, and
            turn ideas into functional digital solutions through
            development and creativity.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center bg-primary-accent px-5 font-semibold text-main-bg transition-colors hover:bg-secondary-accent"
            >
              Explore My Projects
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-12 items-center font-medium text-primary-accent underline decoration-border-color underline-offset-8 transition-colors hover:text-secondary-accent"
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
