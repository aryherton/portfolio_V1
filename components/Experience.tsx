import { education, experience, languages } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experiencia" className="border-t border-border bg-surface px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-medium tracking-wide text-primary uppercase">
            Trajetória
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">Experiência Profissional</h2>
        </div>

        <ol className="relative space-y-10 border-l border-border pl-8">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span className="absolute top-1.5 -left-[calc(2rem+5px)] h-2.5 w-2.5 rounded-full gradient-bg" />
              <p className="text-xs font-medium tracking-wide text-primary uppercase">
                {job.period}
              </p>
              <h3 className="mt-1 text-lg font-semibold">
                {job.role} <span className="text-muted">· {job.company}</span>
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          <div>
            <h3 className="mb-4 text-sm font-medium tracking-wide text-primary uppercase">
              Formação Acadêmica
            </h3>
            <ul className="space-y-4">
              {education.map((item) => (
                <li key={item.school}>
                  <p className="font-medium">{item.school}</p>
                  <p className="text-sm text-muted">{item.course}</p>
                  <p className="text-xs text-muted">{item.period}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-medium tracking-wide text-primary uppercase">
              Idiomas
            </h3>
            <ul className="space-y-4">
              {languages.map((lang) => (
                <li key={lang.name}>
                  <p className="font-medium">{lang.name}</p>
                  <p className="text-sm text-muted">{lang.level}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
