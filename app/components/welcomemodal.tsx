"use client";

import { useEffect, useState } from "react";
import { Plane, ArrowUpRight, ShieldCheck, Wrench, Gauge } from "lucide-react";

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isClosing]);

  const handleClose = () => {
    if (isClosing) return;

    setIsClosing(true);

    window.setTimeout(() => {
      setIsOpen(false);
    }, 550);
  };

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex items-center justify-center overflow-y-auto bg-[#041326]/90 px-4 py-6 backdrop-blur-md ${
        isClosing ? "welcome-overlay-exit" : "welcome-overlay-enter"
      }`}
    >
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 animate-pulse rounded-full bg-[#087FC1]/20 blur-[100px]" />

        <div className="absolute -bottom-32 -right-32 h-96 w-96 animate-pulse rounded-full bg-[#19B5E5]/15 blur-[100px]" />

        <div
          className="absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* Welcome Card */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        className={`relative my-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0B2B4B] via-[#071F39] to-[#06152A] shadow-[0_30px_100px_rgba(0,0,0,0.6)] ${
          isClosing ? "welcome-card-exit" : "welcome-card-enter"
        }`}
      >
        {/* Top accent */}
        <div className="h-1 w-full bg-gradient-to-r from-[#087FC1] via-[#19B5E5] to-white" />

        {/* Decorative aviation graphic */}
        <div className="pointer-events-none absolute -right-16 top-16 opacity-[0.06]">
          <Plane size={300} strokeWidth={0.6} />
        </div>

        <div className="relative px-6 py-9 sm:px-12 sm:py-12">
          {/* Aerotech Brand */}
          <div className="welcome-brand mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#19B5E5]/30 bg-[#19B5E5]/10">
              <Plane className="text-[#19B5E5]" size={25} />
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.25em] text-[#19B5E5]">
                AEROTECH
              </p>

              <p className="mt-1 text-[10px] tracking-[0.2em] text-white/50">
                AVIATION ENGINEERING
              </p>
            </div>
          </div>

          {/* Eyebrow */}
          <div className="welcome-eyebrow mb-5 flex items-center gap-2">
            <span className="h-px w-8 bg-[#19B5E5]" />

            <span className="text-[10px] font-bold tracking-[0.25em] text-[#19B5E5] sm:text-xs">
              YOUR TRUSTED AVIATION PARTNER
            </span>
          </div>

          {/* Main heading */}
          <h2
            id="welcome-title"
            className="welcome-heading max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            Your Aircraft.
            <br />
            <span className="text-[#19B5E5]">Our Responsibility.</span>
          </h2>

          {/* Subtitle and description */}
          <div className="welcome-description">
            <h3 className="mt-7 max-w-lg text-lg font-semibold leading-relaxed text-white sm:text-xl">
              Zimbabwe&apos;s One-Stop Shop for Aircraft Maintenance,
              Engineering and Specialist Aviation Support.
            </h3>

            <p className="mt-4 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
              From aircraft maintenance and engine overhauls to propeller
              services, engineering and specialist aviation support, Aerotech
              brings multiple technical capabilities together under one roof.
            </p>
          </div>

          {/* Service highlights */}
          <div className="welcome-services mt-8 grid grid-cols-3 gap-3 border-y border-white/10 py-6">
            <div className="flex flex-col gap-2">
              <Wrench size={21} className="text-[#19B5E5]" />

              <span className="text-xs font-medium text-white/80 sm:text-sm">
                Maintenance
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <Gauge size={21} className="text-[#19B5E5]" />

              <span className="text-xs font-medium text-white/80 sm:text-sm">
                Overhauls
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <ShieldCheck size={21} className="text-[#19B5E5]" />

              <span className="text-xs font-medium text-white/80 sm:text-sm">
                Airworthiness
              </span>
            </div>
          </div>

          {/* Explore button */}
          <div className="welcome-action mt-8">
            <button
              type="button"
              onClick={handleClose}
              disabled={isClosing}
              className="group relative z-10 flex w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-lg bg-[#19B5E5] px-7 py-4 text-sm font-bold uppercase tracking-wider text-[#061D38] shadow-lg shadow-[#19B5E5]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-white/10 disabled:cursor-wait sm:w-auto"
            >
              <span className="relative z-10">Explore the Website</span>

              <ArrowUpRight
                size={19}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </button>

            <p className="mt-5 text-center text-[10px] tracking-[0.2em] text-white/35 sm:text-left">
              IN AVIATION, RELIABILITY IS EVERYTHING.
            </p>
          </div>
        </div>

        {/* Bottom accent */}
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#19B5E5]/50 to-transparent" />
      </div>
    </div>
  );
}
