"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Users,
  GraduationCap,
  Lightbulb,
  BriefcaseBusiness,
  ArrowUpRight,
  CheckCircle2,
  MoveRight,
} from "lucide-react";

const opportunities = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Workplace Learning",
    description:
      "Gain practical exposure within a working aviation maintenance environment, learning how technical teams operate and deliver specialist services.",
  },
  {
    number: "02",
    icon: Users,
    title: "Experienced Mentorship",
    description:
      "Work alongside experienced engineers, technicians and specialists who share their knowledge and provide practical guidance.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Skills Transfer",
    description:
      "Develop technical understanding through hands-on exposure, observation, guidance and participation in appropriate workplace activities.",
  },
  {
    number: "04",
    icon: GraduationCap,
    title: "Professional Growth",
    description:
      "Build the technical awareness, discipline, professionalism and industry knowledge needed for a long-term career in aviation.",
  },
];

const benefits = [
  "Practical technical exposure",
  "Knowledge sharing and mentorship",
  "Professional discipline and responsibility",
  "Exposure to specialist aviation services",
];

export default function TrainingOpportunities() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 lg:px-10">
      {/* Decorative elements */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-sky-50 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full border border-slate-100" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-sky-500" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-600">
              Creating Opportunity
            </span>
            <span className="h-px w-10 bg-sky-500" />
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#071b33] sm:text-5xl">
            Creating opportunity.
            <span className="block text-sky-600">Building capability.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-600">
            Aerotech is committed to creating opportunities for aspiring
            aviation professionals through workplace learning, mentorship and
            skills transfer.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="mt-16 grid gap-14 lg:grid-cols-2 lg:items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -left-4 -top-4 h-28 w-28 border-l-4 border-t-4 border-sky-500" />

            <div className="relative aspect-[5/4] overflow-hidden bg-slate-100">
              <div className="absolute inset-0 bg-[url('/images/training-mentorship.jpg')] bg-cover bg-center transition duration-700 hover:scale-105" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#071b33]/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                  Knowledge in Action
                </p>
                <h3 className="mt-3 max-w-sm text-3xl font-bold leading-tight">
                  Experience shared. Skills developed. Futures strengthened.
                </h3>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 h-28 w-28 border-b-4 border-r-4 border-sky-500" />
          </motion.div>

          {/* Text and benefits */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="leading-8 text-slate-600">
              Our workforce brings together experienced personnel and emerging
              talent in an environment that promotes technical excellence,
              continuous learning and professional growth.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Through practical experience and guidance from established
              aviation professionals, trainees gain insight into the
              responsibilities, standards and teamwork involved in maintaining
              and supporting aircraft.
            </p>

            <div className="mt-9 border-l-4 border-sky-500 bg-slate-50 p-6">
              <p className="text-lg font-bold leading-8 text-[#071b33]">
                "The future of aviation depends on the knowledge, skills and
                commitment we develop today."
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-sky-500" />
                  <span className="text-sm font-medium text-slate-700">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#071b33] transition hover:text-sky-600"
            >
              Enquire About Training
              <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </motion.div>
        </div>

        {/* Four opportunity cards */}
        <div className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {opportunities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center bg-sky-50 text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="text-xs font-bold tracking-widest text-slate-300">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-[#071b33]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {item.description}
                </p>

                <div className="mt-6 h-px w-10 bg-sky-500 transition-all duration-300 group-hover:w-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
