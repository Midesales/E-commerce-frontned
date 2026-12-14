export interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  label: string;
  image: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 45000,
    oldPrice: 53000,
    rating: 4.7,
    reviews: 120,
    label: "-15%",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900",
    category: "Electronics",
    description:
      "Enjoy your favorite music, podcasts, and calls with these stylish over-ear wireless headphones. A comfortable everyday choice for work, travel, and downtime.",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 65000,
    rating: 4.8,
    reviews: 98,
    label: "New",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900",
    category: "Electronics",
    description:
      "A sleek smartwatch to complement your everyday routine. Its modern design pairs easily with casual outfits, workouts, and time on the go.",
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 72000,
    rating: 4.7,
    reviews: 80,
    label: "Popular",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900",
    category: "Sports",
    description:
      "Step into a versatile pair of running shoes designed for everyday movement. A bold look makes them an easy match for training or casual wear.",
  },
  {
    id: 4,
    name: "Travel Backpack",
    price: 38000,
    rating: 4.6,
    reviews: 70,
    label: "",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900",
    category: "Fashion",
    description:
      "Carry your essentials in this practical travel backpack. Its clean design works well for commuting, day trips, and everyday use.",
  },
];

export const formatPrice = (price: number) =>
  `₦${price.toLocaleString("en-NG")}`;
