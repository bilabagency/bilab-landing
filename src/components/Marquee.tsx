"use client";

import React from "react";
import { motion } from "framer-motion";

const items = [
  "Workflows automaticos",
  "Integraciones API",
  "Agentes IA",
  "Datos centralizados",
  "Reportes en tiempo real",
  "Comunicacion automatizada",
  "CRM conectado",
  "Facturacion sin friccion",
];

const MarqueeContent = React.memo(function MarqueeContent() {
  return (
    <motion.div
      className="flex shrink-0 items-center gap-8"
      animate={{ x: ["0%", "-100%"] }}
      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
    >
      {[...items, ...items].map((item, i) => (
        <div key={`${item}-${i}`} className="flex shrink-0 items-center gap-8">
          <span className="whitespace-nowrap font-[family-name:var(--font-display)] text-sm font-medium tracking-wide text-muted">
            {item}
          </span>
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
        </div>
      ))}
    </motion.div>
  );
});

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-border py-5">
      <div className="flex gap-8">
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
}
