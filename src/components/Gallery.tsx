"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Expand, ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";
import { SectionReveal } from "./MotionPrimitives";

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedItem: GalleryItem | null =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight")
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
    };

    document.body.style.overflow = selectedIndex !== null ? "hidden" : "";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section
      id="gallery"
      className="relative bg-[#FFF9F2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionReveal className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B51F35]">
              Gallery
            </span>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] text-[#262222] sm:text-5xl">
              A Feast for{" "}
              <span className="italic font-normal text-[#86172B]">
                Your Eyes.
              </span>
            </h2>
          </div>
          <p className="max-w-xs text-[13.5px] leading-relaxed text-[#544B4B]">
            Golden textures, vibrant chutneys, and warm cafe moments — tap any
            photo to view closer.
          </p>
        </SectionReveal>

        {/* Asymmetrical Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[230px] lg:gap-5 lg:auto-rows-[260px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <SectionReveal
              key={item.id}
              delay={idx * 0.06}
              className={`h-full ${item.span}`}
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className={`group relative block w-full overflow-hidden rounded-[20px] bg-[#F8F3EB] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B51F35] ${item.aspect}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, (max-width: 1200px) 48vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#262222]/75 via-[#262222]/15 to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-[#FFF9F2] opacity-0 translate-y-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C7A46A]">
                      {item.category}
                    </p>
                    <p className="mt-1 font-serif text-lg font-medium leading-tight">
                      {item.title}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FFF9F2]/40 bg-[#262222]/30 backdrop-blur-xs">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </button>
            </SectionReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1515]/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(null);
              }}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF9F2]/25 bg-[#262222]/60 text-[#FFF9F2] transition-colors hover:bg-[#B51F35]"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(
                  (selectedIndex - 1 + GALLERY_ITEMS.length) %
                    GALLERY_ITEMS.length
                );
              }}
              aria-label="Previous image"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF9F2]/25 bg-[#262222]/60 text-[#FFF9F2] transition-colors hover:bg-[#B51F35] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={selectedItem.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col items-center"
            >
              <div className="relative h-[62vh] w-full overflow-hidden rounded-2xl bg-[#262222] sm:h-[72vh]">
                <Image
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 text-center text-[#FFF9F2]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C7A46A]">
                  {selectedItem.category} • {selectedIndex + 1} /{" "}
                  {GALLERY_ITEMS.length}
                </p>
                <p className="mt-1 font-serif text-xl">{selectedItem.title}</p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % GALLERY_ITEMS.length);
              }}
              aria-label="Next image"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#FFF9F2]/25 bg-[#262222]/60 text-[#FFF9F2] transition-colors hover:bg-[#B51F35] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
