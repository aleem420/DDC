export type MenuGroupId =
  | "cheela-delight"
  | "food-favourites"
  | "beverages"
  | "desserts-specials";

export interface MenuCategoryDef {
  id: string;
  label: string;
  shortLabel: string;
  group: MenuGroupId;
  groupLabel: string;
  subtitle?: string;
  iconName:
    | "Flame"
    | "Sparkles"
    | "Wheat"
    | "Leaf"
    | "Pizza"
    | "Sandwich"
    | "UtensilsCrossed"
    | "Soup"
    | "Coffee"
    | "CupSoda"
    | "IceCreamBowl"
    | "Gift"
    | "Cookie"
    | "Salad"
    | "ChefHat";
  isCheela?: boolean;
}

export const MENU_GROUPS: { id: MenuGroupId; label: string }[] = [
  { id: "cheela-delight", label: "Cheela Delight" },
  { id: "food-favourites", label: "Food Favourites" },
  { id: "beverages", label: "Beverages" },
  { id: "desserts-specials", label: "Desserts & Combos" },
];

export const MENU_CATEGORIES: MenuCategoryDef[] = [
  // CHEELA DELIGHT (10 categories)
  {
    id: "besan-cheelas",
    label: "Besan Cheelas",
    shortLabel: "Besan",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Flame",
    isCheela: true,
  },
  {
    id: "sooji-cheelas",
    label: "Sooji Cheelas",
    shortLabel: "Sooji",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Sparkles",
    isCheela: true,
  },
  {
    id: "rice-cheelas",
    label: "Rice Cheelas",
    shortLabel: "Rice",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Flame",
    isCheela: true,
  },
  {
    id: "wheat-cheelas",
    label: "Wheat Cheelas",
    shortLabel: "Wheat",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Wheat",
    isCheela: true,
  },
  {
    id: "millet-cheelas",
    label: "Millet Cheelas",
    shortLabel: "Millet",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Leaf",
    isCheela: true,
  },
  {
    id: "oats-cheelas",
    label: "Oats Cheelas",
    shortLabel: "Oats",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Wheat",
    isCheela: true,
  },
  {
    id: "moong-cheelas",
    label: "Moong Cheelas",
    shortLabel: "Moong",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Leaf",
    isCheela: true,
  },
  {
    id: "ragi-cheelas",
    label: "Ragi Cheelas",
    shortLabel: "Ragi",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Wheat",
    isCheela: true,
  },
  {
    id: "moonglette",
    label: "Moonglette",
    shortLabel: "Moonglette",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "ChefHat",
    isCheela: true,
  },
  {
    id: "cheela-pizza",
    label: "Pizza",
    shortLabel: "Cheela Pizza",
    group: "cheela-delight",
    groupLabel: "Cheela Delight",
    iconName: "Pizza",
    isCheela: true,
  },

  // OTHER FOOD CATEGORIES (12 categories)
  {
    id: "burger-slider",
    label: "Burger & Slider Delight",
    shortLabel: "Burgers & Sliders",
    group: "food-favourites",
    groupLabel: "Food Favourites",
    iconName: "UtensilsCrossed",
  },
  {
    id: "sandwich-delight",
    label: "Sandwich Delight",
    shortLabel: "Sandwiches",
    group: "food-favourites",
    groupLabel: "Food Favourites",
    iconName: "Sandwich",
  },
  {
    id: "fit-fresh-wraps",
    label: "Fit & Fresh Wraps",
    shortLabel: "Wraps",
    group: "food-favourites",
    groupLabel: "Food Favourites",
    subtitle: "Multi Grain or Whole Wheat",
    iconName: "Salad",
  },
  {
    id: "bread-delight",
    label: "Bread Delight",
    shortLabel: "Bread",
    group: "food-favourites",
    groupLabel: "Food Favourites",
    iconName: "Sandwich",
  },
  {
    id: "maggie-delight",
    label: "Maggie Delight",
    shortLabel: "Maggie",
    group: "food-favourites",
    groupLabel: "Food Favourites",
    iconName: "Soup",
  },
  {
    id: "bhel-delight",
    label: "Bhel Delight",
    shortLabel: "Bhel",
    group: "food-favourites",
    groupLabel: "Food Favourites",
    iconName: "Salad",
  },
  {
    id: "fries",
    label: "Fries",
    shortLabel: "Fries",
    group: "food-favourites",
    groupLabel: "Chinese Delight",
    iconName: "UtensilsCrossed",
  },
  {
    id: "chowmein",
    label: "Chowmein",
    shortLabel: "Chowmein",
    group: "food-favourites",
    groupLabel: "Chinese Delight",
    iconName: "Soup",
  },
  {
    id: "fried-rice",
    label: "Fried Rice",
    shortLabel: "Fried Rice",
    group: "food-favourites",
    groupLabel: "Chinese Delight",
    iconName: "UtensilsCrossed",
  },
  {
    id: "manchurian",
    label: "Manchurian",
    shortLabel: "Manchurian",
    group: "food-favourites",
    groupLabel: "Chinese Delight",
    iconName: "Flame",
  },
  {
    id: "chilli",
    label: "Chilli",
    shortLabel: "Chilli",
    group: "food-favourites",
    groupLabel: "Chinese Delight",
    iconName: "Flame",
  },
  {
    id: "pasta",
    label: "Pasta",
    shortLabel: "Pasta",
    group: "food-favourites",
    groupLabel: "Food Favourites",
    iconName: "ChefHat",
  },

  // BEVERAGES (3 categories)
  {
    id: "tea-hot-beverages",
    label: "Tea & Hot Beverages",
    shortLabel: "Tea & Hot Drinks",
    group: "beverages",
    groupLabel: "Beverages",
    iconName: "Coffee",
  },
  {
    id: "milkshakes-coffee",
    label: "Milkshakes & Coffee Delight",
    shortLabel: "Shakes & Coffee",
    group: "beverages",
    groupLabel: "Beverages",
    iconName: "CupSoda",
  },
  {
    id: "mojitos-delight",
    label: "Mojitos Delight",
    shortLabel: "Mojitos",
    group: "beverages",
    groupLabel: "Beverages",
    iconName: "CupSoda",
  },

  // DESSERTS & SPECIALS (3 categories)
  {
    id: "dessert",
    label: "Dessert",
    shortLabel: "Desserts",
    group: "desserts-specials",
    groupLabel: "Desserts & Specials",
    iconName: "IceCreamBowl",
  },
  {
    id: "chocolates",
    label: "Chocolates",
    shortLabel: "Chocolates",
    group: "desserts-specials",
    groupLabel: "Desserts & Specials",
    iconName: "Cookie",
  },
  {
    id: "combos",
    label: "Combos",
    shortLabel: "Combos",
    group: "desserts-specials",
    groupLabel: "Desserts & Specials",
    iconName: "Gift",
  },
];

export const CHEELA_CATEGORY_IDS = MENU_CATEGORIES.filter(
  (c) => c.isCheela
).map((c) => c.id);
