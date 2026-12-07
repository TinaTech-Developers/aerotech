"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Wrench,
  BookOpen,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
  Plane,
  Users,
} from "lucide-react";
import Link from "next/link";

const commitments = [
  {
    number: "01",
    icon: GraduationCap,
    title: "Develop Future Professionals",
    description:
      "Create opportunities for aspiring aviation professionals to gain practical workplace experience and develop their technical abilities.",
  },
  {
    number: "02",
    icon: Wrench,
    title: "Provide Practical Training",
    description:
      "Offer exposure to real aviation maintenance, engineering and specialist service environments.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Transfer Specialist Knowledge",
    description:
      "Encourage knowledge sharing between experienced personnel and emerging aviation talent.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Support Industry Growth",
    description:
      "Contribute to building technical capability and supporting the continued development of the aviation sector.",
  },
  {
    number: "05",
    icon: ShieldCheck,
    title: "Promote Safety & Professionalism",
    description:
      "Reinforce the importance of safety, technical discipline, professionalism and airworthiness.",
  },
];

export default function IndustryContribution() {
  return (
    <section className="relative isolate overflow-hidden bg-[#071b33] px-6 py-24 lg:px-10">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-white/[0.06]" />
        <div className="absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-white/[0.06]" />
        <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-sky-500/[0.05] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-sky-400" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
              Our Contribution
            </span>
            <span className="h-px w-10 bg-sky-400" />
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Strengthening aviation.
            <span className="block text-sky-400">Empowering its people.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-300">
            By investing in people, Aerotech helps strengthen the aviation
            sector and support its future sustainability. We believe that
            developing technical skills and sharing specialist knowledge are
            essential to the industry's continued growth.
          </p>
        </motion.div>

        {/* Commitment cards */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {commitments.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className={`group border border-white/10 bg-white/[0.04] p-8 transition duration-300 hover:-translate-y-1 hover:border-sky-400/50 hover:bg-white/[0.08] ${
                  index === 3 ? "lg:col-start-1" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center bg-sky-500/10 text-sky-400 transition group-hover:bg-sky-500 group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.7} />
                  </div>

                  <span className="text-sm font-bold tracking-widest text-white/20">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold text-white transition group-hover:text-sky-300">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-7 h-px w-12 bg-sky-500/50 transition-all duration-300 group-hover:w-full group-hover:bg-sky-400" />
              </motion.div>
            );
          })}
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="relative mt-20 overflow-hidden border border-white/10 bg-white/[0.04] px-7 py-12 text-center sm:px-12 sm:py-16"
        >
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/[0.06]" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border border-white/[0.06]" />

          <div className="relative">
            <div className="mx-auto flex h-16 w-16 items-center justify-center bg-sky-500 text-white">
              <Plane className="h-8 w-8" />
            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-sky-400">
              Our Commitment to the Future
            </p>

            <h3 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-5xl">
              Building Skills.
              <span className="block text-sky-400">Creating Opportunity.</span>
              Supporting Aviation.
            </h3>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-400">
              Through experience, mentorship and technical knowledge, Aerotech
              remains committed to helping develop the people who will shape the
              future of aviation.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 bg-sky-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-sky-400"
              >
                Contact Aerotech
                <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300">
                <Users className="h-4 w-4 text-sky-400" />
                Your Industry. Our Future.
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
