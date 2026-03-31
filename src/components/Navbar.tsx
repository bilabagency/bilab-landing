"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X } from "@phosphor-icons/react";

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Impacto", href: "#resultados" },
  { label: "Metodo", href: "#proceso" },
  { label: "Casos", href: "#testimonios" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-10">
        <a href="#" className="flex items-center">
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/648WK3qUUy8DeS9NGDVH/media/2ab0c314-516c-4f26-8ad8-e35db41baf1b.png"
            alt="bi·lab"
            className="h-7 w-auto brightness-0"
          />
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-[family-name:var(--font-body)] text-[13px] font-medium text-muted-dark transition-colors duration-200 hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contacto"
          className="hidden rounded-full bg-fg px-6 py-2.5 font-[family-name:var(--font-display)] text-[13px] font-semibold text-bg transition-all duration-200 hover:bg-fg/85 active:scale-[0.97] md:inline-flex"
        >
          Hablemos
        </a>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-fg md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <List size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 font-[family-name:var(--font-body)] text-lg font-medium text-fg"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="mt-4 rounded-full bg-fg py-3.5 text-center font-[family-name:var(--font-display)] text-sm font-semibold text-bg"
              >
                Hablemos
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom rule */}
      <div className="h-px bg-border" />
    </nav>
  );
}
