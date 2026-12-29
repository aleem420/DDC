"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Clock,
  Instagram,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { restaurant, getWhatsAppUrl } from "@/data/restaurant";
import { SectionReveal, MagneticWrap } from "./MotionPrimitives";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-[#FFF9F2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionReveal className="max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B51F35]">
            Location & Contact
          </span>
          <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#262222] sm:text-5xl">
            Find Your Way to{" "}
            <span className="italic font-normal text-[#86172B]">Delight.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#544B4B]">
            Drop by for a freshly griddled cheela, a quiet cup of chai, or a
            relaxed evening bite with friends and family.
          </p>
        </SectionReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Map Embed */}
          <SectionReveal className="lg:col-span-7">
            <div className="relative aspect-[16/12] w-full overflow-hidden rounded-[24px] border border-[#C7A46A]/35 bg-[#F8F3EB] shadow-[0_20px_50px_-25px_rgba(38,34,34,0.2)] lg:aspect-auto lg:h-full lg:min-h-[440px]">
              <iframe
                title="Drishti Delight Cafe Location on Google Maps"
                src={restaurant.googleMaps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </SectionReveal>

          {/* Right Contact Card */}
          <SectionReveal delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[24px] border border-[#C7A46A]/35 bg-[#F8F3EB] p-7 sm:p-9">
              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF9F2] text-[#B51F35] shadow-xs">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86172B]">
                      Address
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#262222]">
                      {restaurant.address.line1}
                      <br />
                      {restaurant.address.line2}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF9F2] text-[#B51F35] shadow-xs">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86172B]">
                      Contact Number
                    </p>
                    <a
                      href={restaurant.phone.href}
                      className="mt-1.5 block text-[15px] font-medium text-[#262222] transition-colors hover:text-[#B51F35]"
                    >
                      {restaurant.phone.display}
                    </a>
                    <p className="mt-0.5 text-[11px] text-[#544B4B]/75">
                      Verify number in `src/data/restaurant.ts` if updated
                    </p>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF9F2] text-[#B51F35] shadow-xs">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86172B]">
                      Opening Hours
                    </p>
                    <p className="mt-1.5 text-[14.5px] font-medium text-[#262222]">
                      {restaurant.hours.label}: {restaurant.hours.time}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#544B4B]/75">
                      {restaurant.hours.note}
                    </p>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF9F2] text-[#B51F35] shadow-xs">
                    <Instagram className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86172B]">
                      Instagram
                    </p>
                    {restaurant.socials.instagram ? (
                      <a
                        href={restaurant.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 block text-[14.5px] font-medium text-[#262222] hover:text-[#B51F35]"
                      >
                        {restaurant.socials.instagramLabel}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-[13.5px] italic text-[#544B4B]">
                        Editable field — add your verified Instagram link in
                        configuration.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3 border-t border-[#C7A46A]/30 pt-6">
                <MagneticWrap className="w-full">
                  <a
                    href={restaurant.googleMaps.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B51F35] px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.15em] text-[#FFF9F2] transition-colors hover:bg-[#86172B]"
                  >
                    <Navigation className="h-4 w-4" />
                    <span>Get Directions</span>
                  </a>
                </MagneticWrap>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={restaurant.phone.href}
                    className="flex items-center justify-center gap-2 rounded-full border border-[#86172B]/35 bg-[#FFF9F2] px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#262222] transition-colors hover:border-[#B51F35] hover:text-[#B51F35]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Now</span>
                  </a>

                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full border border-[#86172B]/35 bg-[#FFF9F2] px-5 py-3 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#262222] transition-colors hover:border-[#B51F35] hover:text-[#B51F35]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
