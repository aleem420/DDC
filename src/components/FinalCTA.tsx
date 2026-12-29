"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Navigation } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { SectionReveal, MagneticWrap } from "./MotionPrimitives";

export default function FinalCTA() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#86172B] py-20 text-[#FFF9F2] sm:py-28">
      {/* Subtle animated concentric rings */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.16, 0.24, 0.16] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full border border-[#C7A46A]/50"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion ? undefined : { scale: [1, 1.08, 1], opacity: [0.12, 0.22, 0.12] }
        }
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -bottom-40 -right-24 h-[460px] w-[460px] rounded-full border border-[#FFF9F2]/30"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <SectionReveal>
          <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F3D7A4]">
            {restaurant.shortName} • {restaurant.tagline}
          </span>

          <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.06] sm:text-5xl lg:text-6xl">
            Your Next Favourite Bite{" "}
            <span className="italic font-normal text-[#F3D7A4]">Awaits.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-[15.5px] leading-relaxed text-[#FFF9F2]/85 sm:text-base">
            Make your day a little more delightful with Drishti Delight Cafe.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <MagneticWrap>
              <a
                href="#menu"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#FFF9F2] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#86172B] shadow-lg transition-all duration-300 hover:bg-[#F3D7A4] hover:text-[#262222] sm:w-auto"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href={restaurant.googleMaps.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#FFF9F2]/40 px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FFF9F2] transition-all duration-300 hover:border-[#FFF9F2] hover:bg-[#FFF9F2]/10 sm:w-auto"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
            </MagneticWrap>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
