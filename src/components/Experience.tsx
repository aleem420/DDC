"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionReveal, MagneticWrap } from "./MotionPrimitives";

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[72vh] w-full items-center justify-center overflow-hidden bg-[#262222] py-24 sm:py-32"
    >
      {/* Parallax Background */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        className="absolute -inset-y-12 inset-x-0"
      >
        <Image
          src="/images/ambience/cafe-experience.jpg"
          alt="Warm sunlit interior of Drishti Delight Cafe with deep burgundy seating and brass lighting"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#262222]/85 via-[#262222]/55 to-[#262222]/65"
        />
      </motion.div>

      {/* Editorial Copy */}
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <SectionReveal>
          <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C7A46A]">
            <span className="h-[1px] w-8 bg-[#C7A46A]/70" />
            The DDC Experience
            <span className="h-[1px] w-8 bg-[#C7A46A]/70" />
          </span>

          <h2 className="mt-6 font-serif text-5xl font-semibold leading-[1.04] tracking-[-0.02em] text-[#FFF9F2] sm:text-6xl lg:text-7xl">
            Come Hungry.
            <br />
            <span className="italic font-normal text-[#F3D7A4]">
              Leave Happy.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FFF9F2]/85 sm:text-lg">
            Good food, delightful moments, and memories worth sharing — right in
            the warmth of your neighbourhood cafe.
          </p>

          <div className="mt-10 flex justify-center">
            <MagneticWrap>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#FFF9F2] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#86172B] shadow-xl transition-all duration-300 hover:bg-[#B51F35] hover:text-[#FFF9F2]"
              >
                <span>Plan Your Visit</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </MagneticWrap>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
