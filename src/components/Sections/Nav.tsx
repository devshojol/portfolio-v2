"use client";

import { motion } from "framer-motion";
import { navLinks, profile } from "@/data/portfolio";
import useV1NavState from "@/hooks/useV1NavState";
import NavMobileMenu from "./NavMobileMenu";

/** Fixed top navigation that gains a background once scrolled, highlights the section in view and has a mobile menu. */
const Nav = () => {
  const { scrolled, open, setOpen, active } = useV1NavState();

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50">
        <div
          className={`transition-all duration-500 ${
            scrolled
              ? "border-line/80 bg-night/70 border-b backdrop-blur-xl backdrop-saturate-150"
              : "border-b border-transparent"
          }`}>
          <nav className="container-x flex h-16 items-center justify-between md:h-18">
            <a href="#top" className="group flex items-center gap-2.5" aria-label="Home">
              <span className="border-line-strong bg-surface relative flex h-8 w-8 items-center justify-center rounded-lg border">
                <span className="text-accent font-mono text-[13px] font-bold">S</span>
                <span className="bg-accent/10 absolute inset-0 rounded-lg opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" />
              </span>
              <span className="text-ink hidden text-sm font-medium tracking-tight sm:block">{profile.name}</span>
            </a>

            <ul className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-300 ${
                      active === link.href ? "text-ink" : "text-ink-dim hover:text-ink"
                    }`}>
                    {active === link.href && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="border-line-strong bg-surface/80 absolute inset-0 -z-10 rounded-full border"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={profile.resumeUrl}
                download
                className="text-ink-dim hover:text-ink hidden items-center gap-1.5 px-3 py-2 text-[13px] font-medium transition-colors duration-300 sm:inline-flex">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden>
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Résumé
              </a>

              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="border-line-strong bg-surface relative flex h-9 w-9 items-center justify-center rounded-lg border md:hidden">
                <span className="sr-only">Menu</span>
                <span
                  className={`bg-ink absolute h-px w-4 transition-transform duration-300 ${
                    open ? "translate-y-0 rotate-45" : "-translate-y-1"
                  }`}
                />
                <span
                  className={`bg-ink absolute h-px w-4 transition-transform duration-300 ${
                    open ? "translate-y-0 -rotate-45" : "translate-y-1"
                  }`}
                />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <NavMobileMenu isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
};

export default Nav;
