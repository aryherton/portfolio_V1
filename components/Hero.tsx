import Image from "next/image";
import { personal, stackPrincipal } from "@/lib/data";
import { DownloadIcon } from "@/lib/icons";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pt-20 pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <div>
          <p className="mb-4 inline-block rounded-full border border-border bg-surface px-4 py-1 text-xs font-medium tracking-wide text-primary uppercase">
            {personal.role}
          </p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Olá, eu sou <span className="gradient-text">{personal.firstName}</span>
          </h1>
          <p className="mt-2 text-3xl font-semibold text-muted sm:text-4xl">
            Construo APIs e sistemas que escalam.
          </p>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted">
            {personal.summary}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={personal.resumeUrl}
              download={personal.resumeFileName}
              className="inline-flex items-center gap-2 rounded-full gradient-bg px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              <DownloadIcon className="h-4 w-4" />
              Baixar Currículo
            </a>
            <a
              href="#contato"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium text-foreground transition hover:bg-surface"
            >
              Falar comigo
            </a>
          </div>

          <div className="mt-12">
            <p className="mb-4 text-xs font-medium tracking-wide text-muted uppercase">
              Stack principal
            </p>
            <ul className="flex flex-wrap gap-2">
              {stackPrincipal.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative mx-auto flex justify-center">
          <div
            aria-hidden="true"
            className="absolute h-72 w-72 rounded-full opacity-70 blur-3xl sm:h-96 sm:w-96"
            style={{
              background:
                "radial-gradient(circle, var(--primary) 0%, var(--primary-2) 45%, transparent 70%)",
            }}
          />
          <div className="relative h-72 w-72 overflow-hidden rounded-full border-4 border-surface shadow-2xl sm:h-96 sm:w-96">
            <Image
              src={personal.photo}
              alt={`Foto de ${personal.name}`}
              fill
              priority
              sizes="(min-width: 640px) 384px, 288px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
