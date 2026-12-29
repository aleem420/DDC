"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { restaurant, getWhatsAppUrl } from "@/data/restaurant";
import { MagneticWrap } from "./MotionPrimitives";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { href: link.href, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { href: link.href, top: Math.abs(rect.top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveHref(offsets[0].href);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-[#FFF9F2]/95 py-2.5 shadow-[0_6px_30px_rgba(38,34,34,0.06)] backdrop-blur-md border-b border-[#C7A46A]/25"
            : "bg-transparent py-4 md:py-5 border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={() => handleNavClick("#home")}
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B51F35]"
            aria-label={`${restaurant.name} Home`}
          >
            <div className="relative h-12 w-12 shrink-0 sm:h-14 sm:w-14">
              <Image
                src={restaurant.logo}
                alt="Drishti Delight Cafe Official Logo"
                fill
                sizes="56px"
                priority
                className="object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-[17px] font-semibold tracking-tight text-[#262222]">
                Drishti Delight
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-[#B51F35]">
                {restaurant.tagline}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-4 py-2 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                    isActive
                      ? "text-[#B51F35]"
                      : "text-[#262222]/80 hover:text-[#B51F35]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute bottom-0.5 left-4 right-4 h-[1.5px] bg-[#B51F35]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <MagneticWrap className="hidden md:inline-flex">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-[#B51F35] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FFF9F2] shadow-md shadow-[#86172B]/20 transition-all duration-300 hover:bg-[#86172B] hover:shadow-lg hover:shadow-[#86172B]/30"
              >
                <span>Order / Enquire</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#86172B]/20 bg-[#FFF9F2]/80 text-[#262222] transition-colors hover:border-[#B51F35] hover:text-[#B51F35] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-In Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-[#262222]/55 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 flex w-[84%] max-w-sm flex-col bg-[#FFF9F2] p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#C7A46A]/30 pb-5">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12">
                    <Image
                      src={restaurant.logo}
                      alt="Drishti Delight Cafe Logo"
                      fill
                      sizes="48px"
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-base font-semibold text-[#262222]">
                      Drishti Delight
                    </p>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#B51F35]">
                      {restaurant.tagline}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#86172B]/20 text-[#262222] transition-colors hover:bg-[#B51F35] hover:text-[#FFF9F2]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-1 flex-col gap-1">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.05, duration: 0.35 }}
                    className={`group flex items-center justify-between border-b border-[#C7A46A]/20 py-3.5 font-serif text-2xl transition-colors ${
                      activeHref === item.href
                        ? "italic text-[#B51F35]"
                        : "text-[#262222] hover:text-[#B51F35]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-3 pt-6">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B51F35] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFF9F2] transition-colors hover:bg-[#86172B]"
                >
                  Chat on WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={restaurant.phone.href}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#86172B]/30 px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#262222] transition-colors hover:border-[#B51F35] hover:text-[#B51F35]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  {restaurant.phone.display}
                </a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
