export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  overview: string;
  implementation: string[];
  results: string;
};

export const projects: Project[] = [
  {
    slug: "fpga-stopwatch",
    title: "FPGA Stopwatch",
    description:
      "A digital stopwatch implemented on FPGA using Verilog, featuring start/pause, reset, clock division, and seven-segment display control.",
    tech: ["Verilog", "FPGA", "Quartus"],

    overview:
      "A digital stopwatch designed and implemented on the DE10-Standard FPGA development board. The system measures time with 0.1-second resolution and displays the result on seven-segment LEDs.",

    implementation: [
      "50 MHz system clock",
      "Clock divider generating a 0.1-second tick",
      "FSM-based stopwatch control",
      "Push-button debouncing",
      "Seven-segment display decoder",
    ],

    results:
      "The stopwatch operates with a 0.1-second resolution and supports start/pause and reset functions.",
  },

  {
    slug: "two-stage-opamp",
    title: "Two-Stage CMOS Op-Amp",
    description:
      "Designed and simulated a two-stage CMOS operational amplifier, including schematic, layout, DRC, LVS, parasitic extraction, and post-layout simulation.",
    tech: ["Cadence Virtuoso", "CMOS", "Layout", "Spectre"],

    overview:
      "A two-stage CMOS operational amplifier designed using Cadence Virtuoso. The project covers schematic design, transistor-level simulation, physical layout, verification, parasitic extraction, and post-layout analysis.",

    implementation: [
      "Two-stage CMOS amplifier architecture",
      "Cadence Virtuoso schematic design",
      "CMOS physical layout",
      "DRC and LVS verification",
      "Parasitic extraction using Assura RCX",
      "Post-layout Spectre simulation",
    ],

    results:
      "The post-layout simulation achieved a DC gain of approximately 62 dB with a phase margin of approximately 58 degrees.",
  },

  {
    slug: "asic-counter",
    title: "8-bit Counter ASIC Flow",
    description:
      "Explored the RTL-to-GDSII flow of an 8-bit digital design using open-source ASIC design tools.",
    tech: ["Verilog", "OpenLane", "OpenROAD", "Sky130"],

    overview:
      "An 8-bit counter used to explore the complete RTL-to-GDSII ASIC implementation flow using open-source tools and the SkyWater SKY130 PDK.",

    implementation: [
      "RTL design using Verilog",
      "RTL simulation and verification",
      "Logic synthesis",
      "Floorplanning",
      "Placement and routing",
      "Physical design verification",
    ],

    results:
      "The design successfully completed the main stages of the open-source ASIC implementation flow.",
  },
];