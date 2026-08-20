import { personal, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="sobre" className="border-t border-border bg-surface px-6 py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-medium tracking-wide text-primary uppercase">
            Sobre mim
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Experiência sólida em back-end e integrações
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted">
            {personal.summary}
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Ao longo da carreira, atuei tanto no desenvolvimento de software quanto em
            infraestrutura e suporte técnico para clientes de grande porte, o que me deu uma
            visão ampla de como sistemas são construídos, operados e mantidos em produção.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface-2 p-6 text-center"
            >
              <p className="gradient-text text-3xl font-bold sm:text-4xl">{stat.value}</p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
