export default function Contact() {
  return (
    <section id="contact" className="reveal border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-950 px-6 py-16 text-white sm:px-12 sm:py-20">
          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-widest text-zinc-400">
              Get in touch
            </p>

            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Let's build something.
            </h2>

            <p className="mt-6 text-base leading-7 text-zinc-400 sm:text-lg">
              Interested in digital design, VLSI, hardware development, or
              just want to connect? Feel free to reach out.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="mailto:g.huuluc.bsn@gmail.com"
                className="rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-zinc-200"
              >
                Email Me ↗
              </a>

              <a
                href="https://github.com/HuuLuc?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-zinc-500 hover:bg-zinc-900"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/g-huuluc/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-zinc-700 px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-zinc-500 hover:bg-zinc-900"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}