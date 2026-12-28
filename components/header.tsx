"use client";

import React from "react";
import { motion } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();

  return (
    <header className="fixed top-0 left-0 w-full z-[99999] isolate">
      <nav
        aria-label="Primary"
        className="glass-panel glossy-topbar fixed top-0 left-1/2 z-[99999] w-full -translate-x-1/2 rounded-2xl px-3 py-3 sm:top-6 sm:flex sm:h-[3.25rem] sm:w-[min(90vw,44rem)] sm:items-center sm:justify-center sm:px-4 sm:py-0"
      >
        <motion.ul
          className="no-scrollbar flex w-full flex-nowrap items-center justify-start gap-0.5 overflow-x-auto text-[0.8rem] font-medium text-[color:var(--muted)] sm:justify-center sm:gap-4 sm:overflow-visible sm:text-[0.85rem]"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          {links.map((link) => (
            <motion.li
              className="relative flex shrink-0 items-center justify-center"
              key={link.hash}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <Link
                className={clsx(
                  "relative flex items-center justify-center whitespace-nowrap px-2.5 py-2 transition-colors text-[color:var(--muted)] hover:text-[color:var(--text)] sm:px-3",
                  {
                    "text-[color:var(--text)]": activeSection === link.name,
                  }
                )}
                href={link.hash}
                aria-current={activeSection === link.name ? "location" : undefined}
                onClick={() => {
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
              >
                <span className="relative z-10">{link.name}</span>

                {link.name === activeSection && (
                  <motion.span
                    className="bg-[color:var(--surface-2)] border border-[color:var(--line)] rounded-lg absolute inset-0 z-0"
                    layoutId="activeSection"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  ></motion.span>
                )}
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </nav>
    </header>
  );
}
