"use client";

import { motion } from "framer-motion";
import {
  Plane,
  Cog,
  Radio,
  Gauge,
  ScanSearch,
  DraftingCompass,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const trainingAreas = [
  {
    number: "01",
    icon: Plane,
    title: "Aircraft Maintenance",
    description:
      "Practical exposure to aircraft inspection, maintenance, servicing, repair and maintenance procedures.",
    category: "Aircraft Engineering",
  },
  {
    number: "02",
    icon: Cog,
    title: "Engine & Propeller Services",
    description:
      "Experience in engine systems, component maintenance, propeller servicing and overhaul-related activities.",
    category: "Powerplant & Propulsion",
  },
  {
    number: "03",
    icon: Radio,
    title: "Aircraft Avionics",
    description:
      "Exposure to aircraft electrical systems, instruments, radio equipment and avionics maintenance.",
    category: "Aircraft Systems",
  },
  {
    number: "04",
    icon: Gauge,
    title: "Calibration Services",
    description:
      "Practical understanding of pressure, temperature and electrical measurement instruments and calibration processes.",
    category: "Precision Measurement",
  },
  {
    number: "05",
    icon: ScanSearch,
    title: "Non-Destructive Testing",
    description:
      "Introduction to specialist inspection methods used to assess material integrity and identify defects.",
    category: "Inspection & Testing",
  },
  {
    number: "06",
    icon: DraftingCompass,
    title: "Engineering & Fabrication",
    description:
      "Exposure to aircraft structural repairs, engineering processes, fabrication and specialist workshop activities.",
    category: "Technical Engineering",
  },
  {
    number: "07",
    icon: ShieldCheck,
    title: "Airworthiness & Compliance",
    description:
      "Understanding the importance of maintenance records, technical documentation, safety and regulatory requirements.",
    category: "Quality & Safety",
  },
];

export default function TrainingAreas() {
  return (
    <section
      id="training-areas"
      className="relative overflow-hidden bg-[#071b33] px-6 py-24 lg:px-10"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -right-20 top-20 h-[350px] w-[350px] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-sky-500/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-sky-400" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
              Practical Learning Opportunities
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Developing skills across
            <span className="block text-sky-400">
              every aviation discipline.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
            Trainees gain practical exposure across Aerotech's maintenance,
            engineering and specialist service divisions, working alongside
            experienced personnel and developing an understanding of the
            technical standards required in aviation.
          </p>
        </motion.div>

        {/* Training cards */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trainingAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <motion.div
                key={area.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.1,
                }}
                className="group relative flex min-h-[300px] flex-col border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-400/60 hover:bg-white/[0.08] sm:p-8"
              >
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center bg-sky-500/10 text-sky-400 transition duration-300 group-hover:bg-sky-500 group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-white/20">
                    {area.number}
                  </span>
                </div>

                {/* Content */}
                <div className="mt-8">
                  <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-400">
                    {area.category}
                  </p>

                  <h3 className="text-xl font-bold text-white transition group-hover:text-sky-300">
                    {area.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {area.description}
                  </p>
                </div>

                {/* Bottom accent */}
                <div className="mt-auto flex items-center justify-between pt-7">
                  <span className="h-px w-12 bg-sky-500/50 transition-all duration-300 group-hover:w-20 group-hover:bg-sky-400" />

                  <ArrowUpRight className="h-5 w-5 text-white/30 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-sky-400" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="max-w-2xl text-sm leading-7 text-slate-400">
            Practical experience across specialist divisions helps trainees
            develop a broader understanding of the aviation maintenance
            environment.
          </p>

          <span className="shrink-0 text-sm font-bold uppercase tracking-widest text-sky-400">
            Learn. Develop. Advance.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
