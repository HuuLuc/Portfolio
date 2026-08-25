const skillGroups = [
  {
    title: "Digital Design",
    skills: ["Verilog", "RTL Design", "FPGA", "Quartus"],
  },
  {
    title: "IC Design",
    skills: ["CMOS", "Cadence Virtuoso", "Spectre", "Layout"],
  },
  {
    title: "ASIC / Physical Design",
    skills: ["OpenLane", "OpenROAD", "Sky130", "RTL-to-GDSII"],
  },
  {
    title: "Tools & Development",
    skills: ["Git", "Linux", "ModelSim", "VS Code"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="reveal border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
            Skills
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Tools & technologies.
          </h2>

          <p className="mt-4 leading-7 text-zinc-600">
            Technologies and tools I've worked with through coursework,
            personal projects, and hands-on experimentation.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
            key={group.title}
            className="group rounded-2xl border border-zinc-200 bg-white/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:bg-white hover:shadow-xl hover:shadow-zinc-200/40"
            >
              <h3 className="text-lg font-semibold transition-transform duration-300 group-hover:translate-x-1">
                {group.title}
                </h3>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                  key={skill}
                  className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm text-zinc-600 transition-colors duration-200 group-hover:bg-zinc-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}