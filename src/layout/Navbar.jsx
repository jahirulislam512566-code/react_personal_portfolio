'use client';

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { Button } from "@/components/Button";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#testimonials", label: "Testimonials" },
];

export const Navbar = () => {
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  // Dark Mode Toggle with localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      const isDarkMode = savedTheme === "dark";
      setIsDark(isDarkMode);
      document.documentElement.classList.toggle("dark", isDarkMode);
    } else {
      // Default to dark mode
      document.documentElement.classList.add("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    document.documentElement.classList.toggle("dark", newIsDark);
    localStorage.setItem("theme", newIsDark ? "dark" : "light");
  };

  // Scroll handler for active link + navbar background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      let current = "";
      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (!section) return;

        const offsetTop = section.offsetTop - 100;
        if (window.scrollY >= offsetTop) {
          current = link.href;
        }
      });
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (id) => {
    const el = document.querySelector(id);
    if (!el) return;

    const yOffset = -85;
    const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-zinc-950/90 dark:bg-zinc-550/90 backdrop-blur-xl border-b border-white/10 shadow-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <a
          href="#"
          onClick={() => handleScrollTo("#")}
          className="flex items-center gap-1.5 text-2xl font-bold tracking-tighter hover:text-teal-400 transition-colors"
        >
          Jahirul <span className="text-teal-400 text-3xl">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2 bg-zinc-900/80 dark:bg-zinc-900/80 border border-white/10 backdrop-blur-lg rounded-3xl px-2 py-1.5">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleScrollTo(link.href)}
              className={`px-6 py-2.5 text-sm font-medium rounded-3xl transition-all duration-300 ${
                active === link.href
                  ? "bg-teal-500 text-white shadow-lg shadow-teal-500/30"
                  : "text-zinc-400 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          
          {/* Dark Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-3 rounded-2xl bg-zinc-900/80 border border-white/10 hover:bg-zinc-800 transition-all duration-300 flex items-center justify-center"
            aria-label="Toggle dark mode"
          >
            {isDark ? (
              <Sun size={20} className="text-yellow-400" />
            ) : (
              <Moon size={20} className="text-zinc-400" />
            )}
          </button>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button 
              onClick={() => handleScrollTo("#contact")}
              className="bg-teal-500 hover:bg-teal-600 text-white px-6 py-2.5 rounded-2xl font-semibold shadow-lg shadow-teal-500/30 transition-all"
            >
              Hire Me
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-3 rounded-2xl bg-zinc-900/80 border border-white/10 hover:bg-zinc-800 transition-all"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-20 transition-all duration-300 overflow-hidden z-40 ${
          mobileOpen 
            ? "max-h-[400px] opacity-100" 
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-zinc-950/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleScrollTo(link.href)}
                className={`text-left px-6 py-4 rounded-2xl text-lg font-medium transition-all ${
                  active === link.href
                    ? "bg-teal-500 text-white"
                    : "text-zinc-300 hover:bg-white/10"
                }`}
              >
                {link.label}
              </button>
            ))}

            <Button 
              onClick={() => handleScrollTo("#contact")}
              className="mt-4 w-full bg-teal-500 hover:bg-teal-600 text-white py-4 rounded-2xl font-semibold"
            >
              Hire Me
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};