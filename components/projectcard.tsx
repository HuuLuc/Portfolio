import Link from "next/link";

type ProjectCardProps = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
};

export default function ProjectCard({
  slug,
  title,
  description,
  tech,
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${slug}`} className="group block">
      <article className="rounded-2xl border border-zinc-200 bg-white/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:bg-white hover:shadow-xl hover:shadow-zinc-200/40">
        <div className="aspect-video rounded-xl bg-zinc-100" />

        <div className="mt-6">
          <h3 className="text-xl font-semibold tracking-tight">
            {title}
          </h3>

          <p className="mt-3 leading-7 text-zinc-600">
            {description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {tech.map((item) => (
              <span
                key={item}
                className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="mt-6 inline-flex text-sm font-medium transition-transform duration-200 group-hover:translate-x-1">
            View project ↗
            </p>
        </div>
      </article>
    </Link>
  );
}