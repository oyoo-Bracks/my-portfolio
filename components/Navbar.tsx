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
      <nav className="relative flex items-center justify-between px-8 py-6">
        <h1 className="site-brand text-xl font-bold text-primary-text">
          Oyoo<span className="text-secondary-text">.</span>
        </h1>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-primary-text hover:bg-card-bg transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Desktop navigation (always visible on md and up) */}
        <div className="hidden md:flex items-center gap-8 text-sm text-secondary-text">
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
        {/* Mobile navigation dropdown */}
        {isOpen && (
          <div className="absolute left-0 top-full z-50 flex w-full flex-col border-t border-white/10 bg-card-bg px-8 py-6 text-sm shadow-xl md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center px-6 py-3 text-primary-text transition-colors hover:bg-elevated hover:text-primary-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
