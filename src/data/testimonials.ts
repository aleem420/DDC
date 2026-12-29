export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  isPlaceholder: boolean;
}

// Editable placeholder slots — replace with verified Google Reviews
// exported directly from the DDC Google Business Profile.
export const TESTIMONIALS: Testimonial[] = [
  {
    id: "placeholder-1",
    name: "Verified Guest Review",
    role: "Editable placeholder • Google Reviews",
    quote:
      "Paste an authentic customer review from your Google Maps listing highlighting the taste, freshness, and warmth of the cheelas at Drishti Delight Cafe.",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "placeholder-2",
    name: "Verified Guest Review",
    role: "Editable placeholder • Google Reviews",
    quote:
      "Paste an authentic customer review sharing what guests love about the ambience, friendly service, and cozy vibe on Borsi Road.",
    rating: 5,
    isPlaceholder: true,
  },
  {
    id: "placeholder-3",
    name: "Verified Guest Review",
    role: "Editable placeholder • Google Reviews",
    quote:
      "Paste an authentic customer review mentioning favourite dishes such as sandwiches, Maggi, chai, cold coffee, or signature cheelas.",
    rating: 5,
    isPlaceholder: true,
  },
];
