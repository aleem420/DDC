export const restaurant = {
  name: "Drishti Delight Cafe",
  shortName: "DDC",
  tagline: "THE CHEELA HOUSE",
  logo: "/images/ddc-logo-transparent.png",
  description:
    "A warm, modern Indian vegetarian cafe in Durg celebrating the art of freshly prepared cheelas, comforting bites, and delightful beverages.",
  cuisine: "Vegetarian Indian Cafe",

  // Verified from public listings (Justdial, HeyPlaces, Magicpin).
  // Update these fields anytime if exact details change.
  address: {
    line1: "Shop No. 1, Borsi Road, Opposite Axis Bank",
    line2: "Zone 1, Adarsh Nagar, Durg, Chhattisgarh 491001",
    full: "Shop No. 1, Borsi Road, Opposite Axis Bank, Zone 1, Adarsh Nagar, Durg, Chhattisgarh 491001",
    city: "Durg",
    state: "Chhattisgarh",
    postalCode: "491001",
    country: "IN",
  },
  phone: {
    display: "+91 93403 35109",
    href: "tel:+919340335109",
    whatsappNumber: "919340335109",
    whatsappMessage:
      "Hello Drishti Delight Cafe! I would like to enquire about your menu / visiting the cafe.",
  },
  hours: {
    label: "Daily",
    time: "8:00 AM – 10:00 PM",
    note: "Timings may vary on holidays — call ahead to confirm.",
  },
  googleMaps: {
    url: "https://maps.app.goo.gl/X3ZCgq1ytANeTZPN7",
    embedUrl:
      "https://www.google.com/maps?q=Drishti+Delight+Cafe,+Borsi+Road,+Adarsh+Nagar,+Durg,+Chhattisgarh+491001&output=embed",
  },
  socials: {
    // Editable configuration — add your verified official handles here.
    instagram: "",
    instagramLabel: "Add Instagram handle",
    facebook: "",
  },
  rating: {
    // Public listing reference only; update with verified Google rating.
    value: "4.8",
    source: "Local listings",
    isVerifiedGoogle: false,
  },
} as const;

export function getWhatsAppUrl() {
  const encoded = encodeURIComponent(restaurant.phone.whatsappMessage);
  return `https://wa.me/${restaurant.phone.whatsappNumber}?text=${encoded}`;
}
