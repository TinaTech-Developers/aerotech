import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Plane,
  Cog,
  Wrench,
  Radio,
  Gauge,
  ShieldCheck,
  Settings,
  Package,
} from "lucide-react";

const expertise = [
  {
    number: "01",
    title: "Aircraft Maintenance",
    description: "Aircraft maintenance, repairs and rebuilding.",
    href: "/services/aircraft-maintenance",
    icon: Plane,
  },
  {
    number: "02",
    title: "Engine & Propeller",
    description:
      "Piston engines, PT6 components and propeller overhaul support.",
    href: "/services/engine-propeller",
    icon: Cog,
  },
  {
    number: "03",
    title: "Airframe Engineering",
    description: "Structural repairs, sheet metal and fabrication.",
    href: "/services/airframe-engineering",
    icon: Wrench,
  },
  {
    number: "04",
    title: "Electrical & Radio",
    description: "Aircraft electrical and radio installations.",
    href: "/services/electrical-radio",
    icon: Radio,
  },
  {
    number: "05",
    title: "Instrument Calibration",
    description: "Pressure, temperature and electrical calibration.",
    href: "/services/instrument-calibration",
    icon: Gauge,
  },
  {
    number: "06",
    title: "NDT & Corrosion Protection",
    description: "Inspection, testing and corrosion treatments.",
    href: "/services/ndt-corrosion",
    icon: ShieldCheck,
  },
  {
    number: "07",
    title: "Precision Engineering",
    description: "Precision machining and specialist engineering.",
    href: "/services/precision-engineering",
    icon: Settings,
  },
  {
    number: "08",
    title: "Aircraft Spares",
    description: "Aircraft parts and spares support.",
    href: "/services/aircraft-spares",
    icon: Package,
  },
];

export default function OurExpertise() {
  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">
      {/* Background accents */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#19B5E5]/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#087FC1]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#19B5E5]" />
              <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#087FC1]">
                Our Expertise
              </span>
            </div>

            <h2 className="text-4xl font-bold tracking-tight text-[#061D38] sm:text-5xl lg:text-[3.5rem]">
              Aviation Engineering{" "}
              <span className="text-[#087FC1]">Solutions.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Comprehensive aviation maintenance, engineering and technical
              services, delivered with a commitment to quality, safety and
              reliability.
            </p>
          </div>

          <Link
            href="/services"
            className="group inline-flex w-fit items-center gap-3 border-b border-[#19B5E5] pb-2 text-sm font-bold text-[#061D38] transition-colors hover:text-[#087FC1]"
          >
            Explore All Services
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Expertise grid */}
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.number}
                href={item.href}
                className="group relative flex min-h-[235px] flex-col bg-white p-7 transition-all duration-300 hover:bg-[#061D38] sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF8FD] text-[#087FC1] transition-all duration-300 group-hover:bg-white/10 group-hover:text-[#19B5E5]">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>

                  <span className="text-xs font-semibold tracking-widest text-slate-300 transition-colors group-hover:text-[#19B5E5]">
                    {item.number}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="text-lg font-bold text-[#061D38] transition-colors group-hover:text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-500 transition-colors group-hover:text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-end pt-6">
                  <ArrowRight
                    size={18}
                    className="text-[#087FC1] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[#19B5E5]"
                  />
                </div>

                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#19B5E5] transition-all duration-300 group-hover:w-full" />
              </Link>
            );
          })}
        </div>

        {/* Bottom statement */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-7 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-sm leading-7 text-slate-500">
            Integrated technical expertise supporting the maintenance,
            engineering and operational needs of general aviation.
          </p>

          <Link
            href="/services"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#087FC1] transition-colors hover:text-[#061D38]"
          >
            Discover Our Capabilities
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
