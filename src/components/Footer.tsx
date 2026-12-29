"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import { restaurant, getWhatsAppUrl } from "@/data/restaurant";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Signature Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Guest Reviews", href: "#reviews" },
  { label: "Contact & Map", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#5E0F1D] text-[#FFF9F2]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FFF9F2] p-1.5 shadow-md">
                <div className="relative h-full w-full">
                  <Image
                    src={restaurant.logo}
                    alt="Drishti Delight Cafe Official Logo"
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold leading-tight text-[#FFF9F2]">
                  {restaurant.name}
                </h3>
                <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#C7A46A]">
                  {restaurant.tagline}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-[#FFF9F2]/75">
              {restaurant.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C7A46A]">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13.5px] text-[#FFF9F2]/80 transition-colors hover:text-[#F3D7A4]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C7A46A]">
              Visit & Connect
            </h4>
            <ul className="mt-5 space-y-3.5 text-[13.5px] text-[#FFF9F2]/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7A46A]" />
                <span>{restaurant.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C7A46A]" />
                <a
                  href={restaurant.phone.href}
                  className="transition-colors hover:text-[#F3D7A4]"
                >
                  {restaurant.phone.display}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#C7A46A]" />
                <span>
                  {restaurant.hours.label}: {restaurant.hours.time}
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={restaurant.googleMaps.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF9F2]/25 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFF9F2] transition-colors hover:border-[#C7A46A] hover:text-[#F3D7A4]"
              >
                Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF9F2]/25 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#FFF9F2] transition-colors hover:border-[#C7A46A] hover:text-[#F3D7A4]"
              >
                WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#FFF9F2]/15 pt-7 text-[12px] text-[#FFF9F2]/60 sm:flex-row">
          <p>
            © {year} {restaurant.name}. All rights reserved.
          </p>
          <p className="italic font-serif text-[#F3D7A4]/80">
            Crafted with warmth • Borsi Road, Durg
          </p>
        </div>
      </div>
    </footer>
  );
}
