"use client";

import { useState } from "react";
import { personal, socials } from "@/lib/data";
import { CloseIcon, CodeIcon, DownloadIcon, MenuIcon, socialIconMap } from "@/lib/icons";

const navLinks = [
  { href: "#sobre", label: "Sobre" },
  { href: "#skills", label: "Skills" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#projetos", label: "Projetos" },
  { href: "#contato", label: "Contato" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-semibold">
          <CodeIcon className="h-5 w-5 text-primary" />
          <span>Ary Barbosa</span>
        </a>

        <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="transition hover:text-foreground">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          {socials.map((social) => {
            const Icon = socialIconMap[social.icon];
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-muted transition hover:text-foreground"
              >
                <Icon className="h-5 w-5" />
              </a>
            );
          })}
          <a
            href={personal.resumeUrl}
            download={personal.resumeFileName}
            className="inline-flex items-center gap-2 rounded-full gradient-bg px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            <DownloadIcon className="h-4 w-4" />
            Baixar CV
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border bg-background px-6 pb-6 md:hidden">
          <ul className="flex flex-col gap-4 pt-4 text-sm text-muted">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block transition hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-4">
            {socials.map((social) => {
              const Icon = socialIconMap[social.icon];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="text-muted transition hover:text-foreground"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
          <a
            href={personal.resumeUrl}
            download={personal.resumeFileName}
            className="mt-4 inline-flex items-center gap-2 rounded-full gradient-bg px-4 py-2 text-sm font-medium text-white"
          >
            <DownloadIcon className="h-4 w-4" />
            Baixar CV
          </a>
        </div>
      )}
    </header>
  );
}
