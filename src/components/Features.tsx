"use client";

import React from "react";
import { UtensilsCrossed, Heart, Sofa, Sparkles } from "lucide-react";
import { SectionReveal } from "./MotionPrimitives";

const FEATURES = [
  {
    number: "01",
    icon: UtensilsCrossed,
    title: "Taste Worth Remembering",
    description:
      "Golden, flavourful cheelas and cafe staples balanced to keep every craving coming back.",
  },
  {
    number: "02",
    icon: Heart,
    title: "A Delightful Food Experience",
    description:
      "Warm hospitality and freshly griddled plates designed to feel comforting and celebratory.",
  },
  {
    number: "03",
    icon: Sofa,
    title: "A Place to Relax & Enjoy",
    description:
      "An inviting neighbourhood corner on Borsi Road for unhurried tea breaks and good company.",
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Something for Every Craving",
    description:
      "From classic cheelas and stuffed favourites to chai, cold coffee, and light cafe bites.",
  },
];

export default function Features() {
  return (
    <section className="relative bg-[#F8F3EB] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionReveal className="flex flex-col items-start justify-between gap-6 border-b border-[#C7A46A]/35 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B51F35]">
              Why Choose DDC
            </span>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#262222] sm:text-5xl">
              What Makes Every Visit{" "}
              <span className="italic font-normal text-[#86172B]">
                Special?
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#544B4B]">
            Thoughtful food, relaxed warmth, and an easy rhythm that turns an
            ordinary stop into a favourite ritual.
          </p>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <SectionReveal key={feature.number} delay={index * 0.08}>
                <div className="group relative flex h-full flex-col justify-between rounded-[20px] border border-[#C7A46A]/30 bg-[#FFF9F2] p-7 transition-all duration-400 hover:-translate-y-1 hover:border-[#B51F35]/40 hover:shadow-[0_18px_40px_-18px_rgba(134,23,43,0.18)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A46A]/45 text-[#86172B] transition-colors duration-300 group-hover:border-[#B51F35] group-hover:bg-[#B51F35] group-hover:text-[#FFF9F2]">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                      </div>
                      <span className="font-serif text-sm italic text-[#C7A46A]">
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="mt-6 font-serif text-[21px] font-semibold leading-snug text-[#262222]">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#544B4B]">
                      {feature.description}
                    </p>
                  </div>

                  <div className="mt-6 h-[1.5px] w-8 bg-[#C7A46A]/60 transition-all duration-400 group-hover:w-16 group-hover:bg-[#B51F35]" />
                </div>
              </SectionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
