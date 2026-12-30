import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#242321]">
      <Navbar />

      {/* Hero Section */}
      <section
        id="home"
        className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center"
      >
        <p className="mb-4 text-sm font-medium tracking-widest text-stone-400">
          ILLUSTRATOR & DEVELOPER
        </p>

        <h1 className="text-5xl font-bold text-white md:text-7xl">
          Creative Mind.
          <br />
          <span className="text-stone-200">Developer Mindset.</span>
        </h1>

        <p className="mt-6 max-w-xl text-gray-400">
          I create digital experiences by combining creativity, design, and
          technology.
        </p>

        <div className="mt-8 flex gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-stone-200 px-6 py-3 font-medium text-gray-950 transition-colors hover:bg-stone-300"
          >
            View My Work
          </a>

          <a
            href="#contact"
            className="rounded-lg border border-gray-700 px-6 py-3 font-medium text-gray-300 transition-colors hover:border-stone-400 hover:text-white"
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
