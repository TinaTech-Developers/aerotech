"use client";

import { motion } from "framer-motion";
import {
  Award,
  BriefcaseBusiness,
  GraduationCap,
  Users,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const highlights = [
  {
    icon: Award,
    title: "Over Five Decades",
    description: "A longstanding contribution to Zimbabwe's aviation industry.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Practical Experience",
    description:
      "Workplace exposure across multiple aviation technical disciplines.",
  },
  {
    icon: Users,
    title: "Experienced Mentorship",
    description:
      "Learning alongside experienced engineers, technicians and specialists.",
  },
];

export default function TrainingOverview() {
  return (
    <section
      id="training-overview"
      className="relative overflow-hidden bg-white px-6 py-24 lg:px-10"
    >
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full border border-slate-100" />
      <div className="pointer-events-none absolute -right-20 top-32 h-72 w-72 rounded-full border border-slate-100" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-sky-500" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-600">
              Our Commitment to the Future
            </span>
          </div>

          <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#071b33] sm:text-5xl">
            Investing in people.
            <span className="block text-sky-600">Strengthening aviation.</span>
          </h2>

          <p className="mt-8 leading-8 text-slate-600">
            For more than five decades, Aerotech has contributed to the
            development of Zimbabwe's aviation industry not only through
            maintenance services, but also through the training and development
            of aviation professionals.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            As one of the few aviation maintenance organisations that continues
            to provide structured workplace training, Aerotech offers practical
            development opportunities across its maintenance, engine and
            propeller, engineering, calibration and specialist service
            divisions.
          </p>

          <p className="mt-5 leading-8 text-slate-600">
            Our approach brings together experienced personnel and emerging
            talent, creating an environment where knowledge is shared, practical
            skills are developed and professional standards are strengthened.
          </p>

          <Link
            href="#training-areas"
            className="group mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#071b33] transition hover:text-sky-600"
          >
            Explore Training Opportunities
            <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </motion.div>

        {/* Right image and information */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative"
        >
          <div className="absolute -left-5 -top-5 h-28 w-28 border-l-4 border-t-4 border-sky-500" />

          <div className="relative aspect-[5/4] overflow-hidden bg-slate-100">
            <div className="absolute inset-0 bg-[url('/images/training-overview.jpg')] bg-cover bg-center transition duration-700 hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b33]/80 via-transparent to-transparent" />

            <div className="absolute bottom-0 left-0 p-7 sm:p-9">
              <div className="mb-3 flex h-12 w-12 items-center justify-center bg-sky-500 text-white">
                <GraduationCap className="h-6 w-6" />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                Learning Through Experience
              </p>

              <h3 className="mt-2 max-w-sm text-2xl font-bold text-white sm:text-3xl">
                Developing skills. Sharing knowledge. Building careers.
              </h3>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-5 h-28 w-28 border-b-4 border-r-4 border-sky-500" />
        </motion.div>
      </div>

      {/* Highlight cards */}
      <div className="relative mx-auto mt-24 grid max-w-7xl gap-5 md:grid-cols-3">
        {highlights.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="group border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center bg-sky-50 text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>

              <h3 className="mt-6 text-lg font-bold text-[#071b33]">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
