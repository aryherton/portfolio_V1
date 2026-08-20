import { projects } from "@/lib/data";
import { ArrowUpRightIcon } from "@/lib/icons";

export default function Projects() {
  return (
    <section id="projetos" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-medium tracking-wide text-primary uppercase">
            Projetos em destaque
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">Alguns dos meus trabalhos</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted">
            Os cards abaixo são placeholders — substitua por projetos reais assim que
            estiverem prontos para divulgação.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={`${project.title}-${index}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-dashed border-border bg-surface p-6"
            >
              {project.placeholder && (
                <span className="mb-4 inline-block w-fit rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  Placeholder
                </span>
              )}
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {project.description}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full bg-surface-2 px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary"
                >
                  Ver projeto <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              ) : (
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-muted">
                  Link em breve
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
