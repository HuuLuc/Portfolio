import ProjectCard from "@/components/projectcard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="reveal border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            Projects
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Things I've built.
          </h2>

          <p className="mt-4 leading-7 text-zinc-600">
            A collection of hardware design projects, experiments, and
            engineering work.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard
              key={project.slug}
              slug={project.slug}
              title={project.title}
              description={project.description}
              tech={project.tech}
            />
          ))}
        </div>
      </div>
    </section>
  );
}