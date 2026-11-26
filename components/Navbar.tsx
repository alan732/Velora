"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Our Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Areas", href: "/areas" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled ? "rgba(17,18,16,0.96)" : "transparent",
          borderBottom: scrolled ? "1px solid #34352F" : "1px solid transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
      >
        <div className="container-brand flex items-center justify-between h-16 md:h-20">
          {/* Wordmark */}
          <Link
            href="/"
            className="text-xl tracking-[0.25em] uppercase font-sans font-medium transition-opacity duration-300 hover:opacity-70"
            style={{ color: "#F5F1E9", letterSpacing: "0.3em" }}
          >
            VELORA
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-sans font-medium tracking-wide transition-all duration-300 relative group"
                style={{
                  color: pathname === link.href ? "#C6AC83" : "#A8A59D",
                  letterSpacing: "0.08em",
                }}
              >
                {link.label}
                <span
                  className="absolute -bottom-0.5 left-0 h-px transition-all duration-300 group-hover:w-full"
                  style={{
                    width: pathname === link.href ? "100%" : "0%",
                    backgroundColor: "#C6AC83",
                  }}
                />
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center text-xs font-sans font-medium tracking-widest uppercase transition-all duration-300 px-5 py-2.5 border hover:opacity-90"
              style={{
                color: "#111210",
                backgroundColor: "#C6AC83",
                borderColor: "#C6AC83",
                letterSpacing: "0.12em",
              }}
            >
              Request a Quote
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden flex items-center justify-center w-10 h-10 transition-opacity duration-200 hover:opacity-70"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <X size={20} style={{ color: "#F5F1E9" }} />
              ) : (
                <Menu size={20} style={{ color: "#F5F1E9" }} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 md:hidden flex flex-col pt-20"
            style={{ backgroundColor: "#111210" }}
          >
            <nav className="flex flex-col justify-center flex-1 container-brand pb-16" aria-label="Mobile navigation">
              <div className="space-y-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
                  >
                    <Link
                      href={link.href}
                      className="block py-3 border-b text-3xl font-serif transition-colors duration-300 hover:opacity-70"
                      style={{
                        color: pathname === link.href ? "#C6AC83" : "#F5F1E9",
                        borderColor: "#34352F",
                      }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="mt-10"
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center text-xs font-sans font-medium tracking-widest uppercase px-6 py-3.5 transition-opacity duration-300 hover:opacity-80"
                  style={{
                    color: "#111210",
                    backgroundColor: "#C6AC83",
                    letterSpacing: "0.12em",
                  }}
                >
                  Request a Quote
                </Link>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.65, duration: 0.4 }}
                className="mt-auto text-xs tracking-widest uppercase"
                style={{ color: "#A8A59D" }}
              >
                A Higher Standard of Clean.
              </motion.p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
