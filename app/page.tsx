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
        className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center"
      >
        <p className="mb-4 text-sm font-medium tracking-widest text-secondary-text">
          ILLUSTRATOR & DEVELOPER
        </p>

        <h1 className="text-5xl font-bold text-primary-text md:text-7xl">
          Creative Mind.
          <br />
          <span className="text-primary-accent">Developer Mindset.</span>
        </h1>

        <p className="mt-6 max-w-xl text-secondary-text">
          I create digital experiences by combining creativity, design, and
          technology.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <a
            href="#projects"
            className="w-full sm:w-auto rounded-lg bg-primary-accent px-6 py-3 font-medium text-center sm:text-left text-main-bg transition-colors hover:bg-[#b48476]"
          >
            View My Work
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto rounded-lg border border-tertiary-accent px-6 py-3 font-medium text-center sm:text-left text-tertiary-accent bg-main-bg transition-colors hover:bg-tertiary-accent hover:text-main-bg"
          >
            Contact Me
          </a>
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
