"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X } from "@phosphor-icons/react";

const navLinks = [
  { label: "Servicios", href: "#servicios" },
  { label: "Metricas", href: "#resultados" },
  { label: "Proceso", href: "#proceso" },
  { label: "Casos", href: "#testimonios" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 border-b border-border-subtle bg-base/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-6">
        <a href="#" className="flex items-center gap-3">
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/648WK3qUUy8DeS9NGDVH/media/2ab0c314-516c-4f26-8ad8-e35db41baf1b.png"
            alt="bi·lab"
            className="h-7 w-auto"
          />
          <div className="hidden items-center gap-1.5 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-wider text-muted">
              SYSTEMS ONLINE
            </span>
          </div>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-muted transition-colors duration-200 hover:bg-surface-raised hover:text-cream"
            >
              {link.label}
            </a>
          ))}
          <div className="mx-3 h-4 w-px bg-border" />
          <a
            href="#contacto"
            className="rounded-lg border border-gold/20 bg-gold/[0.06] px-4 py-1.5 font-[family-name:var(--font-mono)] text-xs font-medium text-gold transition-all duration-200 hover:border-gold/40 hover:bg-gold/10 active:scale-[0.98]"
          >
            Iniciar diagnostico
          </a>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-muted md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <List size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border-subtle bg-base/95 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 font-[family-name:var(--font-mono)] text-xs text-muted transition-colors hover:bg-surface-raised hover:text-cream"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-lg border border-gold/20 bg-gold/[0.06] px-4 py-2.5 text-center font-[family-name:var(--font-mono)] text-xs font-medium text-gold"
              >
                Iniciar diagnostico
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
