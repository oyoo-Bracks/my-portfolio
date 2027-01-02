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
    <nav
      aria-label="Primary navigation"
      className="relative mx-auto flex w-full max-w-6xl items-center justify-between border-b border-border-color px-6 py-5"
    >
      <a
        href="#home"
        className="site-brand text-xl font-bold text-primary-text"
      >
        Lacerna<span className="text-primary-accent">.</span>
      </a>

      <div className="ml-auto hidden items-center gap-8 text-sm text-secondary-text md:flex">
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="transition-colors hover:text-primary-accent"
          >
            {link.label}
          </a>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto rounded-md p-2 text-primary-text transition-colors hover:bg-card-bg md:hidden"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-6 right-6 top-full z-50 flex flex-col rounded-b-xl border-t border-border-color bg-card-bg py-3 text-sm shadow-xl md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="flex min-h-12 items-center px-5 text-primary-text transition-colors hover:bg-elevated hover:text-primary-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
