"use client";

import React from "react";
import Image from "next/image";
import { Flame, Sparkles, Coffee } from "lucide-react";
import { SectionReveal } from "./MotionPrimitives";

const HIGHLIGHTS = [
  {
    icon: Flame,
    title: "Freshly Prepared",
    description: "Warm plates made to order with care, crunch, and comforting aroma.",
  },
  {
    icon: Sparkles,
    title: "Delightful Flavours",
    description: "Classic Indian inspiration balanced with inviting modern cafe twists.",
  },
  {
    icon: Coffee,
    title: "Made to Enjoy",
    description: "Easy-going bites crafted for relaxed conversations and shared smiles.",
  },
];

export default function BrandIntro() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#F8F3EB] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Image */}
          <SectionReveal className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-[24px] border border-[#C7A46A]/50"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-[#FFF9F2] shadow-xl shadow-[#262222]/10">
                <Image
                  src="/images/ambience/about-spread.jpg"
                  alt="Warm Indian cafe table with freshly prepared golden cheelas and masala chai"
                  fill
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="absolute top-5 left-5 rounded-full bg-[#FFF9F2]/92 px-4 py-1.5 backdrop-blur-xs shadow-sm">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86172B]">
                  Borsi Road • Durg
                </span>
              </div>
            </div>
          </SectionReveal>

          {/* Right Story Copy & Highlights */}
          <div className="lg:col-span-7">
            <SectionReveal>
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-10 bg-[#B51F35]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B51F35]">
                  Welcome to DDC
                </span>
              </div>

              <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.015em] text-[#262222] sm:text-5xl">
                A Little More Than{" "}
                <span className="italic font-normal text-[#86172B]">
                  Just a Meal.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-[15px] leading-[1.85] text-[#544B4B] sm:text-base">
                At Drishti Delight Cafe, every bite is an opportunity to enjoy
                something delightful. Discover the charm of delicious food,
                comforting flavours, and moments worth sharing — from golden,
                crisp cheelas to steaming cups of chai and chilled coffee.
              </p>

              <p className="mt-3 text-[12px] italic text-[#544B4B]/70">
                *Brand messaging shown as editable cafe introduction copy.
              </p>
            </SectionReveal>

            {/* Three Highlight Cards */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
              {HIGHLIGHTS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <SectionReveal key={item.title} delay={0.1 + index * 0.08}>
                    <div className="group h-full rounded-2xl border border-[#C7A46A]/30 bg-[#FFF9F2] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#B51F35]/40 hover:shadow-[0_14px_34px_-12px_rgba(134,23,43,0.16)]">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F3EB] text-[#B51F35] transition-colors duration-300 group-hover:bg-[#B51F35] group-hover:text-[#FFF9F2]">
                        <Icon className="h-4 w-4" strokeWidth={1.75} />
                      </div>
                      <h3 className="mt-4 font-serif text-lg font-semibold text-[#262222]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-[#544B4B]">
                        {item.description}
                      </p>
                    </div>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
