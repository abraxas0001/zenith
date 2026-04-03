import { siteContent } from "@/data/siteContent";

export function ProofProjects() {
  return (
    <section className="section-card p-8">
      <p className="vintage-label">Track record</p>
      <h2 className="display-font mt-3 text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
        Completed and Sold Projects
      </h2>
      <p className="mt-2 text-muted">
        Past delivery references from similar locations.
      </p>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {siteContent.proofProjects.map((project) => (
          <article
            key={project.title}
            className="estate-card p-4"
          >
            <h3 className="font-semibold text-foreground">{project.title}</h3>
            <p className="mt-1 text-sm text-muted">{project.description}</p>
            <a
              href={project.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="accent-link mt-3 inline-block text-sm"
            >
              Open Drive Folder
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
