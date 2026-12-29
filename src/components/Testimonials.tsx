"use client";

import React from "react";
import { Star, ArrowUpRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { restaurant } from "@/data/restaurant";
import { SectionReveal, MagneticWrap } from "./MotionPrimitives";

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="relative bg-[#F8F3EB] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionReveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B51F35]">
              Guest Stories
            </span>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#262222] sm:text-5xl">
              Words That{" "}
              <span className="italic font-normal text-[#86172B]">
                Make Us Smile.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-[#C7A46A]/45 bg-[#FFF9F2] px-5 py-2.5 shadow-xs">
            <div className="flex items-center gap-0.5 text-[#C7A46A]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="text-[12px] font-semibold text-[#262222]">
              {restaurant.rating.value} / 5
            </span>
            <span className="text-[11px] text-[#544B4B]">
              ({restaurant.rating.source})
            </span>
          </div>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((review, index) => (
            <SectionReveal key={review.id} delay={index * 0.08}>
              <article className="relative flex h-full flex-col justify-between rounded-[22px] border border-[#C7A46A]/35 bg-[#FFF9F2] p-7 shadow-[0_10px_30px_-18px_rgba(38,34,34,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#B51F35]/35">
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center gap-1 text-[#C7A46A]"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-[#B51F35]/20" />
                  </div>

                  <p className="mt-5 font-serif text-[17px] italic leading-relaxed text-[#262222]/90">
                    “{review.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#C7A46A]/25 pt-4">
                  <div>
                    <p className="text-[14px] font-semibold text-[#262222]">
                      {review.name}
                    </p>
                    <p className="text-[11px] text-[#544B4B]">{review.role}</p>
                  </div>
                  {review.isPlaceholder && (
                    <span className="rounded-full bg-[#F8F3EB] px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#86172B]">
                      Editable
                    </span>
                  )}
                </div>
              </article>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.15} className="mt-12 text-center">
          <MagneticWrap>
            <a
              href={restaurant.googleMaps.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[#86172B]/35 bg-[#FFF9F2] px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.15em] text-[#86172B] transition-all duration-300 hover:border-[#B51F35] hover:bg-[#B51F35] hover:text-[#FFF9F2]"
            >
              <span>Read Google Reviews</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </MagneticWrap>
          <p className="mt-3 text-[11.5px] text-[#544B4B]/75">
            Placeholder cards above are ready for verified guest quotes from
            your Google Maps listing.
          </p>
        </SectionReveal>
      </div>
    </section>
  );
}
