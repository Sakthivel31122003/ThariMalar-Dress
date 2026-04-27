import heroBanner from '../assets/hero_fashion_banner_1777283197975.png';
import catWomen from '../assets/women_category_image_1777283266111.png';
import catMen from '../assets/men_category_image_1777283291755.png';
import catKids from '../assets/kids_category_image_1777283325258.png';
import prodOrangeDress from '../assets/product_orange_dress_1777283385596.png';
import prodPurpleSuit from '../assets/product_purple_suit_1777283431182.png';
import { image } from 'framer-motion/client';

export const assets = {
  heroBanner,
  catWomen,
  catMen,
  catKids,
};

export const categories = [
  { id: 1, name: "Women Wear", image: catWomen },
  { id: 2, name: "Men Wear", image: catMen },
  { id: 3, name: "Kids Wear", image: catKids },
];

export const products = [
  {
    id: 1,
    name: "Elegant Orange Midi Dress",
    price: 129.99,
    category: "Women Wear",
    img: prodOrangeDress,
    description: "A premium elegant dress suitable for evening parties.",
  },
  {
    id: 2,
    name: "Modern Purple Formal Suit",
    price: 249.99,
    category: "Men Wear",
    img: prodPurpleSuit,
    description: "Sophisticated formal wear for modern men.",
  },
  {
    id: 3,
    name: "Designer Purple Fusion Top",
    price: 79.99,
    category: "Women Wear",
    img: catWomen, // Reuse category image as product
    description: "Stylish and comfortable fusion wear.",
  },
  {
    id: 4,
    name: "Orange Casual Party Dress",
    price: 59.99,
    category: "Kids Wear",
    img: catKids, // Reuse category image as product
    description: "Cute and playful dress for kids.",
  },
  {
    id: 5,
    name: "Street Style Purple Blazer",
    price: 149.99,
    category: "Men Wear",
    img: catMen, // Reuse category image as product
    description: "Casual yet trendy street style blazer.",
  },
  {
    id: 6,
    name: "Sunset Orange Evening Gown",
    price: 189.99,
    category: "Women Wear",
    img: prodOrangeDress, // Reuse
    description: "Luxurious evening gown for special occasions.",
  },
  {
    id: 1,
    name: "Elegant Orange Midi Dress",
    price: 129.99,
    category: "Women Wear",
    img: prodOrangeDress,
    description: "A premium elegant dress suitable for evening parties.",
  },
  {
    id: 2,
    name: "Modern Purple Formal Suit",
    price: 249.99,
    category: "Men Wear",
    img: prodPurpleSuit,
    description: "Sophisticated formal wear for modern men.",
  }
];
