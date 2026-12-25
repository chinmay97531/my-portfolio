"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profileImage } from "@/lib/data";

const links = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [showAvatar, setShowAvatar] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      setShowAvatar(window.scrollY > window.innerHeight * 0.55);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="fixed inset-x-0 top-0 z-50 h-[58px] border-b border-line bg-ground/70 backdrop-blur-[14px]"
    >
      <nav className="section-shell flex h-full items-center justify-between">
        <a href="#home" className="group flex items-center gap-2.5">
          <AnimatePresence initial={false}>
            {showAvatar && (
              <motion.span
                key="nav-avatar"
                initial={{ opacity: 0, scale: 0.7, width: 0 }}
                animate={{ opacity: 1, scale: 1, width: 28 }}
                exit={{ opacity: 0, scale: 0.7, width: 0 }}
                transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                className="relative h-7 shrink-0 overflow-hidden rounded-full ring-1 ring-line"
              >
                <Image
                  src={profileImage}
                  alt="Chinmay Mittal"
                  fill
                  sizes="28px"
                  className="object-cover object-center"
                />
              </motion.span>
            )}
          </AnimatePresence>
          <span className="font-display text-[1.05rem] font-extrabold tracking-[-0.03em] text-ink">
            Chinmay<span className="text-amber">.</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="label rounded-full px-3.5 py-2 text-muted transition-colors duration-300 hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="ml-2">
            <a href="#contact" className="btn-pill !py-2">
              Let&apos;s talk
            </a>
          </li>
        </ul>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="grid h-10 w-10 place-items-center rounded-lg text-ink/80 transition-colors hover:bg-white/[0.04] md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="section-shell mt-2 md:hidden"
          >
            <ul className="surface flex flex-col gap-0.5 rounded-xl p-2">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="label block rounded-lg px-4 py-3 text-ink/80 transition-colors hover:bg-white/[0.04] hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
