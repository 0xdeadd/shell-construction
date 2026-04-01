"use client";

import { useState } from "react";
import Link from "next/link";
import { HardHat, Menu, X, Search } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
  { href: "/track", label: "Track Job" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header>
      <div className="h-1 stripe-warning" />
      <nav className="bg-charcoal-light border-b-2 border-rust">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="bg-rust p-2 rounded">
                <HardHat className="w-6 h-6 sm:w-8 sm:h-8 text-safety-yellow" />
              </div>
              <div>
                <span className="font-heading text-xl sm:text-2xl font-bold text-cream tracking-wide uppercase">
                  Shell Construction
                </span>
                <span className="hidden sm:block text-xs text-concrete-light tracking-widest uppercase">
                  Est. 2001 &bull; Newnan, GA
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 text-sm font-heading uppercase tracking-wider transition-colors ${
                    link.href === "/track"
                      ? "text-safety-yellow hover:text-amber-light flex items-center gap-1"
                      : "text-concrete-light hover:text-cream"
                  }`}
                >
                  {link.href === "/track" && <Search className="w-4 h-4" />}
                  {link.label}
                </Link>
              ))}
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-cream p-2"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-charcoal-lighter">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-6 py-3 font-heading uppercase tracking-wider text-sm border-b border-charcoal-lighter ${
                  link.href === "/track"
                    ? "text-safety-yellow"
                    : "text-concrete-light"
                } hover:bg-charcoal-lighter hover:text-cream transition-colors`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
