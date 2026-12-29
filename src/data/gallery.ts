export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  span: string;
  aspect: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-1",
    src: "/images/hero/hero-cheela.jpg",
    alt: "Golden crispy Indian cheela plated with fresh cilantro and chutneys at Drishti Delight Cafe",
    title: "The Signature Cheela",
    category: "Signature Plate",
    span: "md:col-span-2 md:row-span-2",
    aspect: "aspect-[3/4] md:aspect-auto md:h-full",
  },
  {
    id: "gallery-2",
    src: "/images/gallery/gallery-closeup.jpg",
    alt: "Close-up of crispy lacy golden cheela edge garnished with herbs",
    title: "Crisp Lacy Edges",
    category: "Close-Up",
    span: "md:col-span-1",
    aspect: "aspect-[4/3] md:aspect-auto md:h-full",
  },
  {
    id: "gallery-3",
    src: "/images/gallery/gallery-chutney.jpg",
    alt: "Trio of mint, tamarind, and spiced yogurt dips in ceramic bowls",
    title: "House Chutney Trio",
    category: "Accompaniments",
    span: "md:col-span-1",
    aspect: "aspect-square md:aspect-auto md:h-full",
  },
  {
    id: "gallery-4",
    src: "/images/menu/beverages.jpg",
    alt: "Iced cold coffee paired with steaming cardamom masala chai on sunlit marble",
    title: "Chai & Cold Coffee",
    category: "Beverages",
    span: "md:col-span-1",
    aspect: "aspect-[4/3] md:aspect-auto md:h-full",
  },
  {
    id: "gallery-5",
    src: "/images/menu/fusion-cheela.jpg",
    alt: "Crispy cheese corn fusion cheela with melted golden cheese",
    title: "Fusion Cheese Corn",
    category: "Fusion",
    span: "md:col-span-1",
    aspect: "aspect-[4/3] md:aspect-auto md:h-full",
  },
  {
    id: "gallery-6",
    src: "/images/ambience/cafe-experience.jpg",
    alt: "Warm sunlit interior of Drishti Delight Cafe with deep burgundy seating",
    title: "Warm Cafe Ambience",
    category: "Interiors",
    span: "md:col-span-2",
    aspect: "aspect-[16/9] md:aspect-auto md:h-full",
  },
  {
    id: "gallery-7",
    src: "/images/menu/special-cheela.jpg",
    alt: "Signature garden vegetable masala cheela garnished with fresh cilantro",
    title: "Garden Special Cheela",
    category: "Specials",
    span: "md:col-span-2",
    aspect: "aspect-[4/3] md:aspect-auto md:h-full",
  },
];
