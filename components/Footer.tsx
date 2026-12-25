"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowUp } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import {
  emailAddress,
  emailUrl,
  githubUrl,
  linkedinUrl,
  leetcodeUrl,
  phoneDisplay,
  whatsappUrl,
} from "@/lib/data";

const contactLinks = [
  { label: "GitHub", href: githubUrl, icon: Github },
  { label: "LinkedIn", href: linkedinUrl, icon: Linkedin },
  { label: "LeetCode", href: leetcodeUrl, icon: SiLeetcode },
  { label: "Email", href: emailUrl, icon: Mail },
];

export default function Footer() {
  return (
    <footer id="contact" className="relative scroll-mt-24 overflow-hidden pt-20 sm:pt-24">
      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
        >
          <p className="label text-amber">Contact</p>
          <h2 className="mt-4 max-w-3xl font-display text-[clamp(36px,7vw,84px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink">
            Let&apos;s work together
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            Have a role, project, or idea in mind? I&apos;d love to hear from
            you — I usually reply within a day.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={emailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill"
            >
              <Mail size={14} />
              {emailAddress}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill"
            >
              <Phone size={14} />
              {phoneDisplay}
            </a>
          </div>

          <div className="mt-8 flex items-center gap-2.5">
            {contactLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink/70 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-ground"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </motion.div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Chinmay Mittal</p>
          <a
            href="#home"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-amber"
          >
            Back to top
            <ArrowUp size={14} />
          </a>
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none relative mt-6 h-[12vw] overflow-hidden"
      >
        <p className="absolute inset-x-0 bottom-[-0.28em] text-center font-display text-[22vw] font-extrabold leading-none tracking-[-0.06em] text-ink opacity-[0.03]">
          CHINMAY
        </p>
      </div>
    </footer>
  );
}
