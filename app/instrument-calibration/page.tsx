import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Gauge,
  Thermometer,
  Zap,
  Settings,
  ShieldCheck,
  ClipboardCheck,
  Microscope,
  Mail,
  Phone,
  MoveRight,
} from "lucide-react";

const capabilities = [
  {
    number: "01",
    icon: Gauge,
    title: "Pressure Calibration",
    description:
      "Calibration and verification of pressure measurement instruments to support accurate and dependable readings.",
    items: [
      "Pressure gauges",
      "Pressure measurement instruments",
      "Pressure testing equipment",
    ],
  },
  {
    number: "02",
    icon: Thermometer,
    title: "Temperature Calibration",
    description:
      "Verification of temperature measurement devices to help maintain measurement accuracy and consistency.",
    items: [
      "Temperature indicators",
      "Temperature measurement devices",
      "Temperature testing instruments",
    ],
  },
  {
    number: "03",
    icon: Zap,
    title: "Electrical Calibration",
    description:
      "Measurement checks and verification of electrical instruments used in technical and engineering environments.",
    items: [
      "Electrical measuring instruments",
      "Electrical testing equipment",
      "Measurement standards",
    ],
  },
  {
    number: "04",
    icon: Settings,
    title: "Standard Measurement",
    description:
      "Measurement verification activities supporting dependable readings and confidence in measurement processes.",
    items: [
      "Measurement standards",
      "Instrument verification",
      "Measurement accuracy checks",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Instrument Assessment",
    description:
      "Initial inspection and assessment of the instrument and its calibration requirements.",
  },
  {
    number: "02",
    title: "Testing & Measurement",
    description:
      "Relevant measurements and checks are performed using appropriate reference equipment.",
  },
  {
    number: "03",
    title: "Verification",
    description:
      "Results are reviewed to establish whether the instrument meets the applicable requirements.",
  },
  {
    number: "04",
    title: "Documentation",
    description:
      "Calibration results and relevant service documentation are provided as applicable.",
  },
];

export default function InstrumentCalibrationPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* HERO */}
      <section className="relative isolate min-h-[620px] overflow-hidden bg-[#071b33]">
        <div className="absolute inset-0 -z-20">
          <div className="absolute inset-0 bg-[url('/images/calibration-hero.jpg')] bg-cover bg-center opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06172c] via-[#071b33]/95 to-[#071b33]/45" />
        </div>

        <div className="absolute -right-32 top-20 -z-10 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-16 top-36 -z-10 h-[360px] w-[360px] rounded-full border border-white/10" />

        <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-6 py-24 lg:px-10">
          <div className="max-w-3xl">
            <div className="mb-7 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-sky-400">
              <span className="h-px w-10 bg-sky-400" />
              Precision Measurement Services
            </div>

            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Instrument
              <span className="block text-sky-400">Calibration.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              Precision, consistency and confidence in every measurement.
              Aerotech provides instrument calibration services supporting
              aviation, engineering and technical operations.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 bg-sky-500 px-7 py-4 text-sm font-bold text-white transition hover:bg-sky-400"
              >
                Request Calibration Services
                <ArrowUpRight className="h-5 w-5 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>

              <Link
                href="#capabilities"
                className="inline-flex items-center justify-center gap-3 border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:border-sky-400 hover:text-sky-400"
              >
                Explore Our Capabilities
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-16 flex flex-wrap gap-x-10 gap-y-5 border-t border-white/15 pt-7">
              {[
                "Pressure",
                "Temperature",
                "Electrical",
                "Measurement Standards",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-slate-300"
                >
                  <CheckCircle2 className="h-4 w-4 text-sky-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 hidden bg-sky-500 px-8 py-5 text-sm font-bold uppercase tracking-widest text-white lg:block">
          Aerotech Instrument Calibration
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
              Measurement Confidence
            </p>

            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#071b33] sm:text-5xl">
              Accuracy matters.
              <span className="text-sky-600"> Every measurement counts.</span>
            </h2>

            <p className="mt-7 leading-8 text-slate-600">
              Reliable measurement is essential to safe operations, quality
              engineering and effective maintenance. Instruments must be checked
              and verified to ensure that their readings remain dependable.
            </p>

            <p className="mt-5 leading-8 text-slate-600">
              Aerotech's Instrument Calibration services focus on the
              verification of measurement equipment across pressure, temperature
              and electrical disciplines, helping customers maintain confidence
              in their instruments and measurement processes.
            </p>

            <Link
              href="/contact"
              className="mt-9 inline-flex items-center gap-3 font-bold text-[#071b33] transition hover:text-sky-600"
            >
              Speak to Our Team
              <MoveRight className="h-5 w-5" />
            </Link>
          </div>

          <div className="relative">
            <div className="absolute -left-5 -top-5 h-32 w-32 border-l-4 border-t-4 border-sky-500" />
            <div className="relative aspect-[5/4] overflow-hidden bg-slate-100">
              <div className="absolute inset-0 bg-[url('/images/calibration-laboratory.jpg')] bg-cover bg-center" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071b33]/70 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                  Technical Expertise
                </p>
                <h3 className="mt-2 text-2xl font-bold">
                  Precision in Practice
                </h3>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-5 h-32 w-32 border-b-4 border-r-4 border-sky-500" />
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section id="capabilities" className="bg-[#f4f7fa] px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
              Our Expertise
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#071b33] sm:text-5xl">
              Calibration capabilities.
            </h2>
            <p className="mt-6 leading-8 text-slate-600">
              Our calibration services cover key measurement disciplines
              required across technical, engineering and aviation environments.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {capabilities.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl sm:p-10"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center bg-sky-50 text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <span className="text-sm font-bold tracking-widest text-slate-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-8 text-2xl font-bold text-[#071b33]">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                    {item.items.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-3 text-sm text-slate-600"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-sky-600">
                How We Work
              </p>
              <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#071b33] sm:text-5xl">
                A structured approach to reliable measurements.
              </h2>
              <p className="mt-6 leading-8 text-slate-600">
                Every instrument is assessed according to its intended use and
                applicable requirements. Our process is designed to support
                consistency, traceability where applicable and confidence in the
                results.
              </p>
            </div>

            <div className="space-y-0">
              {process.map((item, index) => (
                <div
                  key={item.number}
                  className="group flex gap-6 border-b border-slate-200 py-7 first:pt-0"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-sky-200 text-sm font-bold text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white">
                    {item.number}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#071b33]">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* QUALITY */}
      <section className="bg-[#071b33] px-6 py-20 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          <div className="md:col-span-1">
            <ShieldCheck className="h-12 w-12 text-sky-400" />
            <h2 className="mt-6 text-3xl font-bold text-white">
              Quality-focused calibration.
            </h2>
          </div>

          <div className="md:col-span-2">
            <p className="text-lg leading-8 text-slate-300">
              Measurement reliability is an important part of engineering
              quality and operational confidence. Aerotech approaches
              calibration with attention to appropriate procedures, suitable
              reference equipment and clear documentation of results.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="flex gap-4">
                <ClipboardCheck className="h-6 w-6 shrink-0 text-sky-400" />
                <div>
                  <h3 className="font-bold text-white">Documented Results</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Relevant calibration findings and service records.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <Microscope className="h-6 w-6 shrink-0 text-sky-400" />
                <div>
                  <h3 className="font-bold text-white">Technical Attention</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Careful assessment and measurement verification.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-sky-500 px-6 py-20 lg:px-10">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/20" />
        <div className="absolute -right-5 -top-16 h-64 w-64 rounded-full border border-white/20" />

        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-100">
              Work With Aerotech
            </p>
            <h2 className="mt-4 text-4xl font-bold leading-tight text-white sm:text-5xl">
              Need dependable calibration services?
            </h2>
            <p className="mt-5 leading-7 text-sky-50">
              Get in touch with our team to discuss your instrument calibration
              requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-3 bg-[#071b33] px-8 py-5 font-bold text-white transition hover:bg-white hover:text-[#071b33]"
          >
            Request a Quote
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
