"use client";

import Link from "next/link";
import { ArrowDown, ArrowUpRight, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function TrainingHero() {
  return (
    <section className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-[#071b33]">
      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[url('/images/aviation-training.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06172c] via-[#071b33]/95 to-[#071b33]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071b33]/80 via-transparent to-[#071b33]/20" />
      </div>

      {/* Decorative elements */}
      <div className="absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full border border-white/10" />
      <div className="absolute -right-20 top-32 -z-10 h-[360px] w-[360px] rounded-full border border-white/10" />
      <div className="absolute right-20 top-52 -z-10 h-40 w-40 rounded-full border border-sky-400/10" />

      <div className="mx-auto w-full max-w-7xl px-6 py-28 lg:px-10">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 flex items-center gap-3"
          >
            <span className="h-px w-12 bg-sky-400" />
            <span className="text-xs font-bold uppercase tracking-[0.28em] text-sky-400 sm:text-sm">
              Training & Development
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            Developing
            <span className="block text-sky-400">Future Aviation</span>
            Professionals.
          </motion.h1>

          {/* Subtitle */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-7 text-xl font-semibold text-white sm:text-2xl"
          >
            Investing in People. Strengthening Aviation.
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
          >
            For more than five decades, Aerotech has contributed to the
            development of Zimbabwe's aviation industry through technical
            expertise, practical workplace training and the development of
            future aviation professionals.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href="#training-areas"
              className="group inline-flex items-center justify-center gap-3 bg-sky-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-sky-400"
            >
              Explore Training Areas
              <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:border-sky-400 hover:text-sky-400"
            >
              Contact Aerotech
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Bottom highlight */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-16 flex flex-wrap items-center gap-5 border-t border-white/15 pt-7"
          >
            <div className="flex h-12 w-12 items-center justify-center bg-white/10 text-sky-400">
              <GraduationCap className="h-6 w-6" />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Practical Experience. Technical Excellence.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Building capability for the future of aviation.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <Link
        href="#training-overview"
        aria-label="Scroll to training overview"
        className="absolute bottom-8 right-8 hidden items-center gap-3 text-xs font-semibold uppercase tracking-widest text-white/60 transition hover:text-sky-400 lg:flex"
      >
        Discover More
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20">
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </span>
      </Link>
    </section>
  );
}
