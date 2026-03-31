"use client";

import { LinkedinLogo, TwitterLogo, EnvelopeSimple } from "@phosphor-icons/react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-10">
        <div className="flex items-center gap-5">
          <img
            src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/648WK3qUUy8DeS9NGDVH/media/2ab0c314-516c-4f26-8ad8-e35db41baf1b.png"
            alt="bi·lab"
            className="h-5 w-auto brightness-0 opacity-50"
          />
          <span className="font-[family-name:var(--font-body)] text-sm text-muted">
            Automatizacion empresarial
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#"
            className="text-muted transition-colors hover:text-fg"
            aria-label="LinkedIn"
          >
            <LinkedinLogo size={18} />
          </a>
          <a
            href="#"
            className="text-muted transition-colors hover:text-fg"
            aria-label="Twitter"
          >
            <TwitterLogo size={18} />
          </a>
          <a
            href="#"
            className="text-muted transition-colors hover:text-fg"
            aria-label="Email"
          >
            <EnvelopeSimple size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
