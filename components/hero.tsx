export default function Hero() {
  return (
    <section className="flex min-h-[calc(100vh-65px)] items-center animate-[fadeIn_0.8s_ease-out]">
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-widest text-zinc-500">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]" />
          Electronics Engineering · VLSI · Digital Design
          </div>

        <h1 className="max-w-5xl text-5xl font-semibold tracking-tight text-zinc-900 sm:text-6xl md:text-7xl">
          Hi, I'm Huu Luc.
          <br />
          I design digital hardware.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600">
          Electronics Engineering student exploring RTL design, FPGA
          development, ASIC implementation, and integrated circuit design.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-800"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-900 transition-all hover:-translate-y-0.5 hover:bg-zinc-100"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
          <span>RTL Design</span>
          <span>FPGA</span>
          <span>ASIC</span>
          <span>VLSI</span>
          <span>CMOS</span>
        </div>
      </div>
    </section>
  );
}