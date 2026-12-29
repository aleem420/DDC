"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { restaurant } from "@/data/restaurant";
import { MagneticWrap } from "./MotionPrimitives";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [0, -35]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#FFF9F2] pt-24 pb-16 sm:pt-28 lg:pt-32 lg:pb-20 editorial-grain"
    >
      {/* Subtle arched cream/ivory decorative backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-32 h-[540px] w-[540px] rounded-full bg-[#F8F3EB] opacity-90 lg:h-[780px] lg:w-[780px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-0 h-[1px] w-full bg-gradient-to-r from-transparent via-[#C7A46A]/20 to-transparent"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -10, 0], rotate: [0, 3, 0] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute bottom-12 left-[6%] hidden h-20 w-20 rounded-full border border-[#C7A46A]/35 lg:block"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-6 xl:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#C7A46A]/45 bg-[#FFF9F2]/90 px-4 py-1.5 shadow-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#B51F35]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#86172B]">
              {restaurant.shortName} • {restaurant.tagline}
            </span>
          </motion.div>

          <h1 className="mt-7 font-serif text-[clamp(2.8rem,6.2vw,5.4rem)] font-semibold leading-[0.98] tracking-[-0.02em] text-[#262222]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              GOOD FOOD.
            </motion.span>
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              GREAT MOOD.
            </motion.span>
            <motion.span
              className="block italic font-normal text-[#B51F35]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              Pure Delight.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-serif text-xl italic text-[#86172B] sm:text-2xl"
          >
            Discover The Art of Cheela.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#544B4B] sm:text-base"
          >
            Freshly prepared flavours, delightful bites, and a taste worth
            coming back for — crafted with warmth in the heart of Durg.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <MagneticWrap>
              <a
                href="#menu"
                className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#B51F35] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.15em] text-[#FFF9F2] shadow-lg shadow-[#86172B]/25 transition-all duration-300 hover:bg-[#86172B] hover:shadow-xl hover:shadow-[#86172B]/30 sm:w-auto"
              >
                <span>Explore Our Menu</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <a
                href="#contact"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#86172B]/35 bg-[#FFF9F2] px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.15em] text-[#262222] transition-all duration-300 hover:border-[#B51F35] hover:text-[#B51F35] sm:w-auto"
              >
                <MapPin className="h-4 w-4 text-[#B51F35]" />
                <span>Visit Our Cafe</span>
              </a>
            </MagneticWrap>
          </motion.div>

          {/* Quiet Editorial Meta Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#C7A46A]/30 pt-5 text-[12px] text-[#544B4B]"
          >
            <span className="font-medium text-[#262222]">
              Borsi Road, Durg
            </span>
            <span className="h-1 w-1 rounded-full bg-[#C7A46A]" />
            <span>Pure Vegetarian Cafe</span>
            <span className="h-1 w-1 rounded-full bg-[#C7A46A]" />
            <span>{restaurant.hours.time}</span>
          </motion.div>
        </div>

        {/* Right Arched Editorial Photography */}
        <div className="relative lg:col-span-6 xl:col-span-6">
          <motion.div
            style={prefersReducedMotion ? undefined : { y: imageY }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto max-w-[500px] lg:ml-auto lg:mr-0"
          >
            {/* Outer decorative gold hairline arch */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-t-[260px] rounded-b-[28px] border border-[#C7A46A]/45 sm:-inset-4"
            />

            {/* Main Cloche-Inspired Arched Image Frame */}
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[240px] rounded-b-[24px] bg-[#F8F3EB] shadow-[0_30px_70px_-20px_rgba(134,23,43,0.22)]">
              <Image
                src="/images/hero/hero-cheela.jpg"
                alt="Signature golden crispy cheela served with fresh mint and tamarind chutneys at Drishti Delight Cafe"
                fill
                priority
                sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 500px"
                className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#262222]/25 via-transparent to-transparent"
              />
            </div>

            {/* Floating Editorial Caption Card */}
            <motion.div
              style={prefersReducedMotion ? undefined : { y: badgeY }}
              initial={{ opacity: 0, x: -24, y: 16 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-5 -left-2 flex items-center gap-3.5 rounded-2xl border border-[#C7A46A]/35 bg-[#FFF9F2]/95 px-5 py-3.5 shadow-[0_14px_40px_rgba(38,34,34,0.12)] backdrop-blur-xs sm:-left-8 sm:bottom-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#86172B] text-[#FFF9F2]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="font-serif text-[15px] font-semibold leading-tight text-[#262222]">
                  The Art of Cheela
                </p>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-[#B51F35]">
                  Griddled Fresh to Order
                </p>
              </div>
            </motion.div>

            {/* Decorative Burgundy Seal Dot */}
            <motion.div
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -right-2 hidden h-20 w-20 flex-col items-center justify-center rounded-full bg-[#86172B] text-center text-[#FFF9F2] shadow-lg sm:flex"
            >
              <span className="font-serif text-[13px] italic leading-none">
                Est.
              </span>
              <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#C7A46A]">
                DDC Durg
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
