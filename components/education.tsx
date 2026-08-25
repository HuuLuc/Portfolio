export default function Education() {
  return (
    <section id="education" className="reveal border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            Education
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Academic background.
          </h2>
        </div>

        <div className="mt-12 rounded-2xl border border-zinc-200 bg-white/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:bg-white hover:shadow-xl hover:shadow-zinc-200/40 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row">
            <div>
              <h3 className="text-xl font-semibold">
                Electronics and Telecommunications
              </h3>

              <p className="mt-2 text-zinc-600">
                University of Science, VNU-HCM
              </p>
            </div>

            <p className="text-sm text-zinc-500">
              2022 — Present
            </p>
          </div>

          <div className="mt-8">
            <p className="text-sm font-medium text-zinc-900">
              Relevant areas
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Digital Design",
                "FPGA",
                "VLSI",
                "IC Design",
                "Embedded Systems",
                "Data Communications",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm text-zinc-600"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}