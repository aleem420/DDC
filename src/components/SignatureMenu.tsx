"use client";

import React, { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  X,
  Flame,
  Sparkles,
  Wheat,
  Leaf,
  Pizza,
  Sandwich,
  UtensilsCrossed,
  Soup,
  Coffee,
  CupSoda,
  IceCreamBowl,
  Gift,
  Cookie,
  Salad,
  ChefHat,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";
import { MENU_ITEMS, formatINR, type MenuItem } from "@/data/menu";
import {
  MENU_CATEGORIES,
  MENU_GROUPS,
  type MenuCategoryDef,
  type MenuGroupId,
} from "@/data/menuCategories";
import { getWhatsAppUrl } from "@/data/restaurant";
import { SectionReveal, MagneticWrap } from "./MotionPrimitives";

const ICON_MAP: Record<MenuCategoryDef["iconName"], React.ElementType> = {
  Flame,
  Sparkles,
  Wheat,
  Leaf,
  Pizza,
  Sandwich,
  UtensilsCrossed,
  Soup,
  Coffee,
  CupSoda,
  IceCreamBowl,
  Gift,
  Cookie,
  Salad,
  ChefHat,
};

// Curated showcase cards for THE CHEELA COLLECTION
const CHEELA_SHOWCASE = [
  {
    id: "besan-cheelas",
    title: "Besan Cheelas",
    subtitle: "5 varieties • from ₹60",
    image: "/images/menu/classic-cheela.jpg",
  },
  {
    id: "sooji-cheelas",
    title: "Sooji Cheelas",
    subtitle: "5 varieties • from ₹60",
    image: "/images/menu/special-cheela.jpg",
  },
  {
    id: "rice-cheelas",
    title: "Rice Cheelas",
    subtitle: "5 varieties • from ₹60",
    image: "/images/menu/schezwan-cheela.jpg",
  },
  {
    id: "wheat-cheelas",
    title: "Wheat Cheelas",
    subtitle: "4 varieties • from ₹60",
    image: "/images/menu/paneer-stuffed-cheela.jpg",
  },
  {
    id: "millet-cheelas",
    title: "Millet Cheelas",
    subtitle: "4 varieties • from ₹99",
    image: "/images/menu/ragi-cheela.jpg",
  },
  {
    id: "oats-cheelas",
    title: "Oats Cheelas",
    subtitle: "6 varieties • incl. Banana & Nutella",
    image: "/images/menu/oats-banana-honey.jpg",
  },
  {
    id: "moong-cheelas",
    title: "Moong Cheelas",
    subtitle: "5 varieties • from ₹99",
    image: "/images/hero/hero-cheela.jpg",
  },
  {
    id: "ragi-cheelas",
    title: "Ragi Cheelas",
    subtitle: "4 varieties • from ₹80",
    image: "/images/menu/ragi-cheela.jpg",
  },
  {
    id: "moonglette",
    title: "Moonglette",
    subtitle: "2 varieties • from ₹149",
    image: "/images/menu/moonglette.jpg",
  },
  {
    id: "cheela-pizza",
    title: "Cheela Pizza",
    subtitle: "4 varieties • from ₹249",
    image: "/images/menu/cheela-pizza.jpg",
  },
];

function MenuPriceDisplay({ item }: { item: MenuItem }) {
  if (item.priceLabel === "MRP") {
    return (
      <span className="inline-flex items-center rounded-full border border-[#C7A46A]/50 bg-[#F8F3EB] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86172B]">
        MRP
      </span>
    );
  }

  if (item.variants && item.variants.length > 0) {
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {item.variants.map((variant) => (
          <span
            key={variant.label}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C7A46A]/35 bg-[#F8F3EB] px-2.5 py-1 text-[11.5px] text-[#262222]"
          >
            <span className="font-medium text-[#544B4B]">{variant.label}</span>
            <span className="font-semibold text-[#86172B]">
              {formatINR(variant.price)}
            </span>
          </span>
        ))}
      </div>
    );
  }

  if (typeof item.price === "number") {
    return (
      <span className="font-serif text-[20px] font-semibold text-[#86172B]">
        {formatINR(item.price)}
      </span>
    );
  }

  return (
    <span className="text-[12px] italic text-[#544B4B]">Price on enquiry</span>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#C7A46A]/25 bg-white transition-all duration-350 hover:-translate-y-1 hover:border-[#B51F35]/35 hover:shadow-[0_18px_42px_-18px_rgba(134,23,43,0.18)]">
      {/* Food Photography */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F8F3EB]">
        <Image
          src={item.image}
          alt={item.name}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Category tag */}
        <span className="absolute top-3 left-3 rounded-full bg-[#FFF9F2]/92 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#86172B] shadow-xs backdrop-blur-xs">
          {item.categoryLabel}
        </span>
        {/* Pure Veg indicator */}
        <span
          title="Pure Vegetarian"
          aria-label="Pure Vegetarian"
          className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-[4px] border border-emerald-700 bg-white/95 shadow-xs"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-700" />
        </span>
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2.5px] origin-left scale-x-0 bg-[#B51F35] transition-transform duration-400 group-hover:scale-x-100"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h4 className="font-serif text-[18px] font-semibold leading-snug text-[#262222] transition-colors group-hover:text-[#86172B]">
          {item.name}
        </h4>
        <p className="mt-2 line-clamp-2 flex-1 text-[12.5px] leading-relaxed text-[#544B4B]">
          {item.description}
        </p>

        <div className="mt-4 flex items-end justify-between gap-2 border-t border-[#C7A46A]/20 pt-3.5">
          <MenuPriceDisplay item={item} />
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#C7A46A] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B51F35]" />
        </div>
      </div>
    </article>
  );
}

export default function SignatureMenu() {
  const [selectedGroup, setSelectedGroup] = useState<MenuGroupId | "all">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const menuListRef = useRef<HTMLDivElement>(null);
  const categoryScrollRef = useRef<HTMLDivElement>(null);

  // Category counts from MENU_ITEMS
  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const item of MENU_ITEMS) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  // Visible sub-category pills based on selected group
  const visibleCategories = useMemo(() => {
    if (selectedGroup === "all") return MENU_CATEGORIES;
    return MENU_CATEGORIES.filter((c) => c.group === selectedGroup);
  }, [selectedGroup]);

  // Filtered items
  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (q) {
        return (
          item.name.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      }
      if (selectedCategory !== "all") {
        return item.category === selectedCategory;
      }
      if (selectedGroup !== "all") {
        const cat = MENU_CATEGORIES.find((c) => c.id === item.category);
        return cat?.group === selectedGroup;
      }
      return true;
    });
  }, [searchQuery, selectedCategory, selectedGroup]);

  // Group filtered items by category for clean editorial sections
  const groupedSections = useMemo(() => {
    const groups: { def: MenuCategoryDef; items: MenuItem[] }[] = [];
    for (const def of MENU_CATEGORIES) {
      const items = filteredItems.filter((item) => item.category === def.id);
      if (items.length > 0) {
        groups.push({ def, items });
      }
    }
    return groups;
  }, [filteredItems]);

  const jumpToCategory = (catId: string, group?: MenuGroupId) => {
    if (group) setSelectedGroup(group);
    setSelectedCategory(catId);
    setSearchQuery("");
    setTimeout(() => {
      menuListRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const resetFilters = () => {
    setSelectedGroup("all");
    setSelectedCategory("all");
    setSearchQuery("");
  };

  const handleGroupClick = (group: MenuGroupId | "all") => {
    setSelectedGroup(group);
    setSelectedCategory("all");
    setSearchQuery("");
    categoryScrollRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  return (
    <section
      id="menu"
      className="relative bg-[#FFF9F2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <SectionReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-8 bg-[#C7A46A]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B51F35]">
              Explore Our Menu • DDC
            </span>
            <span className="h-[1px] w-8 bg-[#C7A46A]" />
          </div>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.015em] text-[#262222] sm:text-5xl">
            Something Delicious for{" "}
            <span className="italic font-normal text-[#86172B]">
              Every Craving.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[#544B4B]">
            From our signature Cheelas to delightful bites and refreshing
            beverages, discover your next favourite across{" "}
            <span className="font-semibold text-[#262222]">
              {MENU_ITEMS.length} menu items
            </span>{" "}
            and{" "}
            <span className="font-semibold text-[#262222]">
              {MENU_CATEGORIES.length} categories
            </span>
            .
          </p>
        </SectionReveal>

        {/* Dedicated THE CHEELA COLLECTION Showcase */}
        <SectionReveal
          delay={0.08}
          className="mt-14 overflow-hidden rounded-[28px] border border-[#C7A46A]/35 bg-[#F8F3EB] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#B51F35]">
                <Flame className="h-3.5 w-3.5" />
                Signature House Speciality
              </span>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#262222] sm:text-4xl">
                The Cheela{" "}
                <span className="italic font-normal text-[#86172B]">
                  Collection
                </span>
              </h3>
              <p className="mt-2 max-w-xl text-[14px] text-[#544B4B]">
                Discover a world of flavours, crafted around everyone&apos;s
                favourite Cheela. Tap any style to jump directly to its menu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => handleGroupClick("cheela-delight")}
              className="inline-flex items-center gap-2 rounded-full border border-[#86172B]/35 bg-[#FFF9F2] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#86172B] transition-colors hover:bg-[#86172B] hover:text-[#FFF9F2]"
            >
              View All 44 Cheelas
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {CHEELA_SHOWCASE.map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => jumpToCategory(card.id, "cheela-delight")}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#C7A46A]/25 bg-[#FFF9F2] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#B51F35]/45 hover:shadow-lg hover:shadow-[#86172B]/12"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECE4D8]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 44vw, (max-width: 1024px) 30vw, 18vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#262222]/55 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 right-2.5 truncate font-serif text-[15px] font-semibold text-[#FFF9F2]">
                    {card.title}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-1 px-3 py-2.5 text-[11px] text-[#544B4B]">
                  <span className="truncate">{card.subtitle}</span>
                  <ArrowUpRight className="h-3 w-3 shrink-0 text-[#B51F35] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Search & Group Filter Sticky Control Bar */}
        <div
          ref={menuListRef}
          className="scroll-mt-24 mt-14 sticky top-[68px] z-30 -mx-5 border-y border-[#C7A46A]/30 bg-[#FFF9F2]/95 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8 lg:mx-0 lg:rounded-2xl lg:border lg:px-5 lg:shadow-[0_12px_32px_-16px_rgba(38,34,34,0.12)]"
        >
          <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#86172B]/70" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search your favourite food..."
                aria-label="Search menu items"
                className="w-full rounded-full border border-[#C7A46A]/45 bg-white py-2.5 pl-11 pr-10 text-[13.5px] text-[#262222] placeholder:text-[#544B4B]/60 focus:border-[#B51F35] focus:outline-none focus:ring-2 focus:ring-[#B51F35]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#544B4B] hover:bg-[#F8F3EB] hover:text-[#B51F35]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* High-level Group Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => handleGroupClick("all")}
                className={`shrink-0 rounded-full px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  selectedGroup === "all" && !searchQuery
                    ? "bg-[#86172B] text-[#FFF9F2] shadow-sm"
                    : "bg-[#F8F3EB] text-[#262222] hover:text-[#B51F35]"
                }`}
              >
                All Menu
              </button>
              {MENU_GROUPS.map((group) => {
                const active = selectedGroup === group.id && !searchQuery;
                return (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => handleGroupClick(group.id)}
                    className={`shrink-0 rounded-full px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                      active
                        ? "bg-[#86172B] text-[#FFF9F2] shadow-sm"
                        : "bg-[#F8F3EB] text-[#262222] hover:text-[#B51F35]"
                    }`}
                  >
                    {group.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scrollable Sub-Category Pills */}
          <div
            ref={categoryScrollRef}
            className="mt-3 flex items-center gap-2 overflow-x-auto pt-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
              }}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                selectedCategory === "all" && !searchQuery
                  ? "border-[#B51F35] bg-[#B51F35] text-[#FFF9F2]"
                  : "border-[#C7A46A]/35 bg-white text-[#262222] hover:border-[#B51F35]/50 hover:text-[#B51F35]"
              }`}
            >
              <SlidersHorizontal className="h-3 w-3" />
              <span>All ({visibleCategories.reduce((acc, c) => acc + (categoryCounts[c.id] || 0), 0)})</span>
            </button>

            {visibleCategories.map((cat) => {
              const Icon = ICON_MAP[cat.iconName];
              const active = selectedCategory === cat.id && !searchQuery;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSearchQuery("");
                  }}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition-colors ${
                    active
                      ? "border-[#B51F35] bg-[#B51F35] text-[#FFF9F2]"
                      : "border-[#C7A46A]/35 bg-white text-[#262222] hover:border-[#B51F35]/50 hover:text-[#B51F35]"
                  }`}
                >
                  <Icon className="h-3 w-3" />
                  <span>{cat.shortLabel}</span>
                  <span
                    className={`text-[10px] ${
                      active ? "text-[#FFF9F2]/80" : "text-[#544B4B]/70"
                    }`}
                  >
                    {categoryCounts[cat.id] || 0}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Search / Filter Summary */}
        {(searchQuery || selectedCategory !== "all" || selectedGroup !== "all") && (
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F8F3EB] px-4 py-3 text-[13px] text-[#544B4B]">
            <p>
              Showing{" "}
              <span className="font-semibold text-[#262222]">
                {filteredItems.length}
              </span>{" "}
              {filteredItems.length === 1 ? "item" : "items"}
              {searchQuery ? (
                <>
                  {" "}
                  matching{" "}
                  <span className="font-semibold text-[#86172B]">
                    &ldquo;{searchQuery}&rdquo;
                  </span>
                </>
              ) : null}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#B51F35] hover:underline"
            >
              Show Complete Menu
            </button>
          </div>
        )}

        {/* Menu Sections */}
        <AnimatePresence mode="wait">
          {groupedSections.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-16 rounded-3xl border border-dashed border-[#C7A46A]/60 bg-[#F8F3EB] px-6 py-16 text-center"
            >
              <p className="font-serif text-2xl text-[#262222]">
                No dishes matched &ldquo;{searchQuery}&rdquo;
              </p>
              <p className="mt-2 text-[14px] text-[#544B4B]">
                Try searching for &ldquo;cheela&rdquo;, &ldquo;paneer&rdquo;,
                &ldquo;maggie&rdquo;, &ldquo;mojito&rdquo;, or
                &ldquo;brownie&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 rounded-full bg-[#86172B] px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#FFF9F2] hover:bg-[#B51F35]"
              >
                Reset Search
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedGroup}-${selectedCategory}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-12 space-y-14"
            >
              {groupedSections.map(({ def, items }) => {
                const Icon = ICON_MAP[def.iconName];
                return (
                  <div key={def.id} id={`cat-${def.id}`} className="scroll-mt-44">
                    {/* Category Header */}
                    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#C7A46A]/35 pb-4">
                      <div>
                        <p className="flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#C7A46A]">
                          <Icon className="h-3.5 w-3.5 text-[#B51F35]" />
                          {def.groupLabel}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#262222] sm:text-3xl">
                          {def.label}
                          {def.subtitle && (
                            <span className="ml-2.5 font-sans text-[12px] font-normal text-[#544B4B]">
                              ({def.subtitle})
                            </span>
                          )}
                        </h3>
                      </div>
                      <span className="rounded-full bg-[#F8F3EB] px-3 py-1 text-[11px] font-medium text-[#86172B]">
                        {items.length} {items.length === 1 ? "item" : "items"}
                      </span>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {items.map((item) => (
                        <MenuCard key={item.id} item={item} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Enquiry CTA */}
        <SectionReveal delay={0.1} className="mt-16 text-center">
          <p className="text-[12.5px] text-[#544B4B]">
            All prices shown in Indian Rupees (₹) as per the latest Drishti
            Delight Cafe menu. Packaged items are billed at MRP.
          </p>
          <div className="mt-6 flex justify-center">
            <MagneticWrap>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#86172B] px-8 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FFF9F2] shadow-lg shadow-[#86172B]/20 transition-all duration-300 hover:bg-[#B51F35]"
              >
                <span>Order or Enquire on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticWrap>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
