"use client";

import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile } from "@/data/portfolio";

/** Full-screen mobile menu for the nav, listing the section links and the résumé download. */
const NavMobileMenu = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="bg-night/95 fixed inset-0 z-40 backdrop-blur-xl md:hidden">
          <div className="container-x flex h-full flex-col justify-center gap-1">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                onClick={onClose}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 * i + 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="border-line text-ink flex items-baseline gap-4 border-b py-5 text-3xl font-semibold tracking-tight">
                <span className="text-accent font-mono text-xs">0{i + 1}</span>
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href={profile.resumeUrl}
              download
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.45 }}
              className="border-line-strong text-ink-dim mt-8 inline-flex w-fit items-center gap-2 border-b pb-1 text-sm font-medium">
              Download résumé
            </motion.a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NavMobileMenu;
