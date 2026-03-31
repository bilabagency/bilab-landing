"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Pasamos de dedicar 3 personas a facturacion a que se haga sola. El ROI lo vimos en el primer mes.",
    name: "Valentina Ruiz Montoya",
    role: "COO, Distribuidora Atlantis",
  },
  {
    quote:
      "Lo que tardaba 4 dias ahora pasa en 20 minutos. No exagero. El onboarding de clientes se automatizo por completo.",
    name: "Marcos Delucchi",
    role: "Director, Estudio Contable MDL",
  },
  {
    quote:
      "Cada vez que sumamos un producto nuevo, adaptan los flujos en dias. El soporte continuo es lo que mas valor nos da.",
    name: "Carolina Rivas Etcheverry",
    role: "Head of Ops, Frete Logistica",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-cream py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <p className="mb-20 font-[family-name:var(--font-body)] text-sm font-medium text-muted md:mb-28">
          Lo que dicen nuestros clientes
        </p>

        <div className="space-y-0">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-6 border-t border-fg/10 py-12 md:grid-cols-[2fr_1fr] md:items-start md:gap-16 md:py-16"
            >
              <p className="font-[family-name:var(--font-display)] text-2xl font-medium leading-snug tracking-tight text-fg md:text-3xl lg:text-4xl">
                &ldquo;{t.quote}&rdquo;
              </p>

              <div className="md:pt-2 md:text-right">
                <p className="font-[family-name:var(--font-display)] text-base font-semibold text-fg">
                  {t.name}
                </p>
                <p className="mt-1 font-[family-name:var(--font-body)] text-sm text-muted">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-fg/10" />
        </div>
      </div>
    </section>
  );
}
