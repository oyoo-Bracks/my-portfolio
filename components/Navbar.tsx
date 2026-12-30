
export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-6">
      <h1 className="text-xl font-bold text-white">
        Oyoo<span className="text-stone-300">.</span>
      </h1>

      <div className="flex items-center gap-8 text-sm text-gray-400">
        <a href="#home" className="transition-colors hover:text-stone-200">
          Home
        </a>

        <a href="#about" className="transition-colors hover:text-stone-200">
          About
        </a>

        <a href="#projects" className="transition-colors hover:text-stone-200">
          Projects
        </a>

        <a href="#skills" className="transition-colors hover:text-stone-200">
          Skills
        </a>

        <a href="#contact" className="transition-colors hover:text-stone-200">
          Contact
        </a>
      </div>
    </nav>
  );
}
