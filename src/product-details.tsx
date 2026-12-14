import { useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from "lucide-react";
import { formatPrice, products, type Product } from "./products";

interface ProductDetailsProps {
  productId: number;
}

interface CartItem {
  id: number;
  quantity: number;
}

function isCartItem(value: unknown): value is CartItem {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "number" &&
    "quantity" in value &&
    typeof value.quantity === "number"
  );
}

export default function ProductDetails({ productId }: ProductDetailsProps) {
  const product = products.find((item) => item.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [cartError, setCartError] = useState("");

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F8FC] px-5 text-[#17172B]">
        <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold">Product not found</h1>
          <a
            href="/"
            className="mt-5 inline-flex items-center gap-2 font-bold text-[#6424C8]"
          >
            <ArrowLeft size={18} />
            Back to shop
          </a>
        </section>
      </main>
    );
  }

  function addToCart(productToAdd: Product) {
    try {
      const currentCart: unknown = JSON.parse(
        localStorage.getItem("shopease.cart") ?? "[]",
      );
      if (!Array.isArray(currentCart) || !currentCart.every(isCartItem)) {
        throw new Error("Cart data is invalid.");
      }

      const existingItem = currentCart.find(
        (item) => item.id === productToAdd.id,
      );
      const updatedCart: CartItem[] = existingItem
        ? currentCart.map((item) =>
            item.id === productToAdd.id
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          )
        : [...currentCart, { id: productToAdd.id, quantity }];

      localStorage.setItem("shopease.cart", JSON.stringify(updatedCart));
      setCartError("");
      setAddedToCart(true);
    } catch (error) {
      console.error("Unable to add product to cart:", error);
      setCartError("Unable to add this product to your cart. Please try again.");
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F8FC] text-[#17172B]">
      <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-360 items-center justify-between px-5 py-4 lg:px-10">
          <a href="/" className="flex items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF7A24] text-white">
              <ShoppingCart size={22} />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Shop<span className="text-[#6424C8]">Ease</span>
            </span>
          </a>
          <a
            href="/#products"
            className="flex items-center gap-2 text-sm font-bold text-[#6424C8] transition hover:text-[#4B159F]"
          >
            <ArrowLeft size={17} />
            Continue shopping
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-360 px-5 py-8 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-sm text-gray-500"
        >
          <a href="/" className="transition hover:text-[#6424C8]">
            Home
          </a>
          <ChevronRight size={15} />
          <a href="/#products" className="transition hover:text-[#6424C8]">
            Products
          </a>
          <ChevronRight size={15} />
          <span className="truncate font-semibold text-[#17172B]">
            {product.name}
          </span>
        </nav>

        <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div className="flex min-h-80 items-center justify-center overflow-hidden rounded-3xl bg-white p-5 shadow-sm sm:min-h-120 sm:p-10">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-105 w-full object-contain"
            />
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-9">
            <p className="text-sm font-bold uppercase tracking-wider text-[#FF7A24]">
              {product.category}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={17} className="fill-yellow-400" />
                <span className="font-bold text-[#17172B]">
                  {product.rating}
                </span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-500">{product.reviews} reviews</span>
              <span className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-green-700">
                <Check size={16} />
                In stock
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-b border-gray-100 pb-6">
              <span className="text-3xl font-extrabold text-[#6424C8]">
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <>
                  <span className="text-base text-gray-400 line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                  <span className="rounded-md bg-orange-50 px-2 py-1 text-xs font-bold text-[#FF7A24]">
                    {product.label} off
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 leading-relaxed text-gray-600">
              {product.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <div className="inline-flex h-12 items-center justify-between rounded-xl border border-gray-200 sm:w-36">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  disabled={quantity <= 1}
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  className="flex h-full w-12 items-center justify-center text-gray-600 transition hover:text-[#6424C8] disabled:opacity-40"
                >
                  <Minus size={16} />
                </button>
                <span aria-live="polite" className="font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((value) => value + 1)}
                  className="flex h-full w-12 items-center justify-center text-gray-600 transition hover:text-[#6424C8]"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#6424C8] px-5 font-bold text-white transition hover:bg-[#4B159F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6424C8]"
              >
                <ShoppingCart size={18} />
                Add to Cart
              </button>
            </div>

            {addedToCart && (
              <p role="status" className="mt-3 text-sm font-medium text-green-700">
                {quantity} × {product.name} added to your cart.
              </p>
            )}
            {cartError && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-600">
                {cartError}
              </p>
            )}

            <div className="mt-8 divide-y divide-gray-100 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-4 p-4">
                <Truck size={22} className="shrink-0 text-[#6424C8]" />
                <div>
                  <p className="text-sm font-bold">Free delivery</p>
                  <p className="mt-1 text-xs text-gray-500">
                    On orders over ₦50,000
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4">
                <ShieldCheck size={22} className="shrink-0 text-[#6424C8]" />
                <div>
                  <p className="text-sm font-bold">Secure checkout</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Your payment details are protected
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
