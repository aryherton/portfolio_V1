import { personal, socials } from "@/lib/data";
import { DownloadIcon, MailIcon, MapPinIcon, PhoneIcon, socialIconMap } from "@/lib/icons";

export default function Contact() {
  return (
    <section id="contato" className="border-t border-border bg-surface px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-3xl border border-border bg-surface-2 p-10 text-center sm:p-16">
          <p className="mb-3 text-xs font-medium tracking-wide text-primary uppercase">
            Vamos conversar
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">Tem um projeto em mente?</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            Estou aberto a novas oportunidades e parcerias. Entre em contato por e-mail,
            telefone ou pelas minhas redes.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted">
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 transition hover:text-foreground"
            >
              <MailIcon className="h-4 w-4 text-primary" />
              {personal.email}
            </a>
            <a
              href={`tel:${personal.phoneHref}`}
              className="flex items-center gap-2 transition hover:text-foreground"
            >
              <PhoneIcon className="h-4 w-4 text-primary" />
              {personal.phone}
            </a>
            <span className="flex items-center gap-2">
              <MapPinIcon className="h-4 w-4 text-primary" />
              {personal.location}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {socials.map((social) => {
              const Icon = socialIconMap[social.icon];
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm transition hover:bg-surface"
                >
                  <Icon className="h-4 w-4" />
                  {social.name}
                </a>
              );
            })}
          </div>

          <a
            href={personal.resumeUrl}
            download={personal.resumeFileName}
            className="mt-8 inline-flex items-center gap-2 rounded-full gradient-bg px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            <DownloadIcon className="h-4 w-4" />
            Baixar Currículo
          </a>
        </div>
      </div>
    </section>
  );
}
