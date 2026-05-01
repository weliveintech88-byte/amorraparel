import setCocoa from "@/assets/products/set-cocoa.png";
import setPink from "@/assets/products/set-pink.png";
import setPink2 from "@/assets/products/set-pink-2.png";
import setBlue from "@/assets/products/set-blue.png";
import setSage from "@/assets/products/set-sage.png";
import setGrey from "@/assets/products/set-grey.png";
import hero from "@/assets/products/hero.png";
import lifestyle1 from "@/assets/products/lifestyle-1.png";
import lifestyle2 from "@/assets/products/lifestyle-2.png";
import lifestyle3 from "@/assets/products/lifestyle-3.png";
import lifestyle4 from "@/assets/products/lifestyle-4.png";
import lifestyle5 from "@/assets/products/lifestyle-5.png";
import lifestyle6 from "@/assets/products/lifestyle-6.png";
import lifestyle7 from "@/assets/products/lifestyle-7.png";

export const heroImage = hero;
export const lifestyleImages = [
  lifestyle1, lifestyle2, lifestyle3, lifestyle4,
  lifestyle5, lifestyle6, lifestyle7, hero,
];

export type ColorVariant = {
  color: string;
  hex: string;
  images: string[];
  stock: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  price: number;
  originalPrice?: number;
  categoryId: string;
  images: string[];
  sizes: string[];
  colorVariants: ColorVariant[];
  isNew: boolean;
  isFeatured: boolean;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
};

export const categories: Category[] = [
  { id: "1", name: "Matching Sets", slug: "full-sets", description: "Signature top + legging combos.", image: setCocoa },
  { id: "2", name: "Leggings", slug: "leggings", description: "Sculpting, four-way stretch.", image: setSage },
  { id: "3", name: "Sports Bras", slug: "sports-bras", description: "Medium-to-high support.", image: setPink },
  { id: "4", name: "Jackets & Tops", slug: "jackets", description: "Layer up in style.", image: setBlue },
  { id: "5", name: "Accessories", slug: "accessories", description: "Finishing touches.", image: setGrey },
];

const fullColorRange: ColorVariant[] = [
  { color: "Cocoa", hex: "#8B5A3C", images: [setCocoa, hero], stock: 25 },
  { color: "Plum", hex: "#7a3a6a", images: [setPink2, setPink], stock: 30 },
  { color: "Pink", hex: "#E48BA8", images: [setPink, setPink2], stock: 30 },
  { color: "Blue", hex: "#6FA3C7", images: [setBlue], stock: 20 },
  { color: "Sage", hex: "#8FA98A", images: [setSage], stock: 35 },
  { color: "Grey", hex: "#8a8a8a", images: [setGrey], stock: 40 },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Essential Matching Set",
    slug: "essential-set",
    description: "High-waisted leggings with a ribbed long-sleeve crop. Seamless, four-way stretch.",
    longDescription:
      "Our signature matching set in our buttery nylon-spandex blend. The high-rise waistband sculpts and supports while the ribbed long-sleeve crop moves with you from studio to street. Sweat-wicking, squat-proof, and confidence-boosting.",
    price: 1299,
    originalPrice: 1499,
    categoryId: "1",
    images: [setCocoa, hero, setPink, setSage],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorVariants: fullColorRange,
    isNew: true,
    isFeatured: true,
  },
  {
    id: "2",
    name: "Amor Sports Bra",
    slug: "amor-sports-bra",
    description: "Medium support, removable padding, flattering scoop neckline.",
    longDescription:
      "The everyday bra you'll reach for again and again. Soft, supportive, and beautifully cut. Removable pads, wide underband, and our signature buttery handfeel.",
    price: 699,
    originalPrice: 799,
    categoryId: "3",
    images: [setPink, setCocoa, setBlue, setSage],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorVariants: fullColorRange,
    isNew: true,
    isFeatured: false,
  },
  {
    id: "3",
    name: "High-Waisted Sculpt Legging",
    slug: "high-waisted-leggings",
    description: "Premium sculpting leggings with four-way stretch fabric.",
    longDescription:
      "A high-rise waistband sculpts the midsection while four-way stretch fabric moves with every squat, lunge, and stride. Hidden waistband pocket. Squat-proof guarantee.",
    price: 899,
    originalPrice: 999,
    categoryId: "2",
    images: [setSage, setBlue, setCocoa, setGrey],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorVariants: fullColorRange,
    isNew: false,
    isFeatured: true,
  },
  {
    id: "4",
    name: "Featherweight Crop Jacket",
    slug: "featherweight-jacket",
    description: "Soft-shell layering jacket for studio to street.",
    longDescription:
      "Lightweight, breathable, and wind-resistant. Cropped silhouette layers effortlessly over any set. Thumbholes, zip pockets, and reflective trim.",
    price: 1099,
    categoryId: "4",
    images: [setBlue, setGrey, setCocoa],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorVariants: fullColorRange.slice(0, 4),
    isNew: true,
    isFeatured: false,
  },
  {
    id: "5",
    name: "Studio Tank",
    slug: "studio-tank",
    description: "Ribbed racerback tank with built-in shelf bra.",
    longDescription:
      "A flattering racerback silhouette in our ribbed performance knit. Built-in shelf bra for light support. Pair with the Sculpt Legging for a polished studio look.",
    price: 549,
    categoryId: "1",
    images: [setPink2, setPink, setCocoa],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorVariants: fullColorRange,
    isNew: false,
    isFeatured: true,
  },
  {
    id: "6",
    name: "Everyday Bike Short",
    slug: "everyday-bike-short",
    description: "5\" inseam compression short with hidden pocket.",
    longDescription:
      "Compressive, opaque, and beautifully cut. The everyday short for spin, pilates, and lazy Sunday errands.",
    price: 599,
    originalPrice: 699,
    categoryId: "2",
    images: [setGrey, setSage, setCocoa],
    sizes: ["XS", "S", "M", "L", "XL"],
    colorVariants: fullColorRange,
    isNew: true,
    isFeatured: false,
  },
];

export const formatPrice = (cents: number) => `R${cents.toLocaleString("en-ZA")}`;
