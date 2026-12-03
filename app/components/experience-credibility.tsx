import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plane, ShieldCheck, Award, Wrench } from "lucide-react";

const experienceHighlights = [
  {
    icon: Plane,
    title: "Aviation Expertise",
    description:
      "Supporting general aviation operations with specialist technical capabilities.",
  },
  {
    icon: ShieldCheck,
    title: "Airworthiness Focus",
    description:
      "Committed to safety, quality workmanship and dependable maintenance support.",
  },
  {
    icon: Wrench,
    title: "Technical Capability",
    description:
      "Bringing maintenance, engineering and specialist services together.",
  },
];

export default function ExperienceCredibility() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#19B5E5]/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#087FC1]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Image and experience highlight */}
          <div className="relative">
            <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-[#082B52] sm:min-h-[520px]">
              <Image
                src="/images/experience/outside hangar_edited.png"
                alt="Aerotech aviation maintenance and aircraft engineering"
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#061D38]/90 via-[#061D38]/10 to-transparent" />

              <div className="absolute bottom-8 left-8 right-8">
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#19B5E5]" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#19B5E5]">
                    A Legacy of Aviation Excellence
                  </span>
                </div>

                <p className="max-w-sm text-2xl font-bold leading-snug text-white sm:text-3xl">
                  Experience built through decades of aviation service.
                </p>
              </div>
            </div>

            {/* 50+ experience badge */}
            <div className="absolute -bottom-8 right-5 flex min-w-[190px] items-center gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-2xl sm:-right-6 sm:min-w-[220px]">
              <div>
                <span className="block text-4xl font-black leading-none text-[#087FC1] sm:text-5xl">
                  50+
                </span>
                <span className="mt-2 block text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  Years of Experience
                </span>
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#087FC1]/10">
                <Award size={25} className="text-[#087FC1]" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="pt-6 lg:pt-0">
            <div className="mb-6 inline-flex items-center gap-3">
              <span className="h-px w-10 bg-[#087FC1]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#087FC1]">
                Experience & Credibility
              </span>
            </div>

            <h2 className="text-3xl font-black leading-tight tracking-tight text-[#082B52] sm:text-4xl lg:text-5xl">
              Built on More Than Five Decades of
              <span className="text-[#087FC1]"> Aviation Experience</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-slate-600">
              For over 50 years, Aerotech has supported aircraft owners, charter
              operators, government institutions and aviation organisations with
              dependable maintenance and technical support.
            </p>

            <div className="mt-9 space-y-6">
              {experienceHighlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#087FC1]/10">
                      <Icon size={22} className="text-[#087FC1]" />
                    </div>

                    <div>
                      <h3 className="font-bold text-[#082B52]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Closing statement */}
            <div className="mt-10 border-l-4 border-[#19B5E5] pl-5">
              <h3 className="text-xl font-black text-[#082B52] sm:text-2xl">
                Your Trusted Partner in Airworthiness.
              </h3>
              <p className="mt-2 text-sm font-medium text-[#087FC1]">
                Keeping You Flying with Confidence.
              </p>
            </div>

            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-3 rounded-lg bg-[#082B52] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#087FC1]"
            >
              Discover Our Story
              <ArrowUpRight
                size={18}
                className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
