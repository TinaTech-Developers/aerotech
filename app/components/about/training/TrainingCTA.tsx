"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  Phone,
  MoveRight,
} from "lucide-react";

export default function TrainingCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-sky-500 px-6 py-20 lg:px-10">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 -top-40 h-[500px] w-[500px] rounded-full border border-white/20" />
        <div className="absolute -right-16 -top-24 h-[350px] w-[350px] rounded-full border border-white/20" />
        <div className="absolute -bottom-40 left-1/4 h-[450px] w-[450px] rounded-full border border-white/10" />
      </div>

      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid items-center gap-12 lg:grid-cols-[1fr_auto]"
        >
          {/* Main content */}
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-white/70" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-sky-100">
                The Future Starts Here
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Be part of the
              <span className="block text-[#071b33]">future of aviation.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-sky-50 sm:text-lg">
              Aerotech believes in developing people, sharing knowledge and
              strengthening the aviation industry. Get in touch with our team to
              discuss workplace training and development opportunities.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-[#071b33] px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#071b33]"
              >
                Enquire About Training
                <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="/about/"
                className="inline-flex items-center justify-center gap-3 border border-white/50 px-8 py-4 text-sm font-bold text-white transition hover:border-white hover:bg-white/10"
              >
                Discover Aerotech
                <MoveRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Supporting card */}
          <div className="relative w-full max-w-sm border border-white/30 bg-white/10 p-8 backdrop-blur-sm">
            <div className="flex h-14 w-14 items-center justify-center bg-white text-sky-600">
              <GraduationCap className="h-7 w-7" />
            </div>

            <h3 className="mt-7 text-2xl font-bold text-white">
              Investing in People.
            </h3>

            <p className="mt-3 text-sm leading-7 text-sky-50">
              Strengthening technical capability and supporting the next
              generation of aviation professionals.
            </p>

            <div className="mt-7 border-t border-white/20 pt-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-100">
                Aerotech's Commitment
              </p>
              <p className="mt-2 text-lg font-bold text-white">
                Your Industry. Our Future.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
