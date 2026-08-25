export default function About() {
  return (
    <section id="about" className="reveal border-t">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          
          <div>
            <p className="text-sm font-medium uppercase tracking-widest text-zinc-500">
              About Me
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Electronics student interested in hardware design.
            </h2>
          </div>

          <div className="space-y-5 leading-7 text-zinc-600">
            <p>
              I'm an Electronics and Telecommunications student interested in
              digital design, integrated circuits, and hardware development.
            </p>

            <p>
              My current focus is on RTL design, FPGA development, ASIC
              implementation, and CMOS circuit design.
            </p>

            <p>
              This portfolio is where I document the things I build, the
              technologies I learn, and my progress as an engineer.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}