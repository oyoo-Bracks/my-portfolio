"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="flex items-center justify-between px-8 py-6">
        <h1 className="text-xl font-bold text-white">
          Oyoo<span className="text-stone-300">.</span>
        </h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-stone-300 hover:bg-stone-800/50 transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Desktop navigation (always visible on md and up) */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-stone-200"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile navigation dropdown */}
      {isOpen && (
        <div className="md:hidden flex flex-col px-8 pt-6 pb-8 text-sm">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center px-6 py-3 text-stone-300 transition-colors hover:bg-stone-800/50 hover:text-stone-100"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
