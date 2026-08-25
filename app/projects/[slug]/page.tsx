import Link from "next/link";
import { projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="min-h-screen">
        <div className="mx-auto max-w-4xl px-6 py-24">
          <h1 className="text-3xl font-semibold">
            Project not found
          </h1>

          <Link
            href="/#projects"
            className="mt-6 inline-block text-sm text-zinc-500 hover:text-black"
          >
            ← Back to projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <Link
          href="/#projects"
          className="text-sm text-zinc-500 transition-colors hover:text-black"
        >
          ← Back to projects
        </Link>

        <div className="mt-12">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            Project
          </p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((item) => (
              <span
                key={item}
                className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-600"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-16 aspect-video rounded-2xl bg-zinc-100" />

        <div className="mt-16 space-y-12">
          <section>
            <h2 className="text-2xl font-semibold">
              Overview
            </h2>

            <p className="mt-4 leading-8 text-zinc-600">
              {project.overview}
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              Implementation
            </h2>

            <ul className="mt-4 space-y-3 text-zinc-600">
              {project.implementation.map((item) => (
                <li key={item} className="flex gap-3">
                  <span>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold">
              Results
            </h2>

            <p className="mt-4 leading-8 text-zinc-600">
              {project.results}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}