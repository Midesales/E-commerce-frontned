
import {
  Search,
  ShoppingCart,
  Heart,
  UserRound,
  Menu,
  Truck,
  ShieldCheck,
  Headphones,
  RotateCcw,
  ArrowRight,
  Star,
  ChevronRight,
  Zap,
  ClipboardList,
  LogOut,
} from "lucide-react";
import heroImage from "./assets/woman-shopping-bag.png";
import footerImage from "./assets/shopease-bigger-deals-product-artwork.png"
import { formatPrice, products } from "./products";

const categories = [
  {
    name: "Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500",
  },
  {
    name: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  },
  {
    name: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
  },
  {
    name: "Beauty",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
  },
  {
    name: "Sports",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500",
  },
  {
    name: "Groceries",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500",
  },
];

function Homepage() {
  return (
    <div className="min-h-screen bg-[#F8F8FC] text-[#17172B]">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-360 items-center justify-between gap-5 px-5 py-4 lg:px-10">
          {/* Logo */}
          <a href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF7A24] text-white">
              <ShoppingCart size={22} />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Shop<span className="text-[#6424C8]">Ease</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 text-sm font-semibold md:flex">
            <a href="#" className="text-[#6424C8]">Home</a>
            <a href="#products" className="transition hover:text-[#6424C8]">
              Shop
            </a>
            <a href="#categories" className="transition hover:text-[#6424C8]">
              Categories
            </a>
            <a href="#about" className="transition hover:text-[#6424C8]">
              About
            </a>
            <a href="#footer" className="transition hover:text-[#6424C8]">
              Contact
            </a>
          </nav>

          {/* Search */}
          <div className="hidden max-w-sm flex-1 items-center rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 lg:flex">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
            <Search size={19} className="text-[#6424C8]" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button aria-label="Wishlist" className="hidden sm:block">
              <Heart size={21} />
            </button>
            <button aria-label="Shopping cart" className="relative">
              <ShoppingCart size={22} />
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#FF7A24] text-[10px] text-white">
                0
              </span>
            </button>
            <details className="group relative hidden sm:block">
              <summary
                aria-label="Open account menu"
                className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full bg-purple-100 text-[#6424C8] transition hover:bg-purple-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6424C8] [&::-webkit-details-marker]:hidden"
              >
                <UserRound size={19} />
              </summary>
              <div className="absolute right-0 top-full z-50 mt-3 w-60 overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                  My Account
                </p>
                <a
                  href="/login"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-purple-50 hover:text-[#6424C8]"
                >
                  <UserRound size={17} />
                  Manage My Account
                </a>
                <a
                  href="/#orders"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-purple-50 hover:text-[#6424C8]"
                >
                  <ClipboardList size={17} />
                  My Orders
                </a>
                <a
                  href="/#cancellations"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-purple-50 hover:text-[#6424C8]"
                >
                  <RotateCcw size={17} />
                  My Cancellations
                </a>
                <a
                  href="/#returns"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition hover:bg-purple-50 hover:text-[#6424C8]"
                >
                  <RotateCcw size={17} />
                  My Returns
                </a>
                <div className="my-1 border-t border-gray-100" />
                <a
                  href="/logout"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
                >
                  <LogOut size={17} />
                  Logout
                </a>
              </div>
            </details>
            <button aria-label="Open menu" className="md:hidden">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>

      <main className=" px-5 py-6">
        {/* Hero Banner */}
        <section className="relative flex min-h-95 items-center overflow-hidden rounded-[28px] bg-linear-to-r from-[#42139B] via-[#7925C9] to-[#FF7A24]">
          <div className="relative z-10 max-w-xl px-7 py-12 text-white sm:px-12 lg:px-16">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider">
              <Zap size={15} className="text-yellow-300" />
              Your favourite shopping destination
            </span>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Shop Smarter,
              <span className="block text-[#FFD43B]">
                Live Better.
              </span>
            </h1>

            <p className="mt-5 max-w-sm text-base leading-relaxed text-purple-100 sm:text-lg">
              Discover amazing products at unbeatable prices.
              Everything you need, all in one place.
            </p>

            <a
              href="#products"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#FFD43B] px-7 py-3.5 font-bold text-[#251044] shadow-lg transition hover:-translate-y-1 hover:bg-yellow-300"
            >
              Shop Now <ArrowRight size={19} />
            </a>
          </div>

          {/* Hero Image */}
          <div className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
            <div className="absolute inset-0 z-10 bg-linear-to-r from-[#6820B8] via-transparent to-transparent" />
            <img
              src={heroImage}
              alt="Shopping inspiration"
              className="h-full w-full object-cover object-center"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="absolute -bottom-24 right-20 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />
        </section>

        {/* Store Benefits */}
        <section
          id="about"
          className="my-8 grid grid-cols-2 gap-5 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-4"
        >
          {[
            {
              icon: Truck,
              title: "Free Shipping",
              description: "On orders over ₦50,000",
            },
            {
              icon: ShieldCheck,
              title: "Secure Payments",
              description: "100% secure checkout",
            },
            {
              icon: Headphones,
              title: "24/7 Support",
              description: "Always here to help",
            },
            {
              icon: RotateCcw,
              title: "Easy Returns",
              description: "Hassle-free returns",
            },
          ].map((benefit) => (
            <div key={benefit.title} className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-[#6424C8]">
                <benefit.icon size={22} />
              </div>
              <div>
                <h3 className="text-sm font-bold">{benefit.title}</h3>
                <p className="mt-1 text-xs text-gray-500">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Categories */}
        <section id="categories" className="py-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#FF7A24]">
                Explore our store
              </p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                Shop by Category
              </h2>
            </div>
            <a
              href="#products"
              className="flex items-center gap-1 text-sm font-bold text-[#6424C8]"
            >
              View all <ChevronRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {categories.map((category) => (
              <a
                href="#products"
                key={category.name}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-32 overflow-hidden bg-gray-100">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-3 text-center">
                  <h3 className="text-sm font-bold">{category.name}</h3>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section id="products" className="py-10">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-[#FF7A24]">
                Handpicked for you
              </p>
              <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
                Featured Products
              </h2>
            </div>
            <a
              href="#products"
              className="flex items-center gap-1 text-sm font-bold text-[#6424C8]"
            >
              View all <ChevronRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-44 overflow-hidden bg-gray-100 sm:h-56">
                  <a
                    href={`/products/${product.id}`}
                    aria-label={`View ${product.name} details`}
                    className="block h-full w-full"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </a>

                  {product.label && (
                    <span className="absolute left-3 top-3 rounded-lg bg-[#FF7A24] px-2.5 py-1 text-xs font-bold text-white">
                      {product.label}
                    </span>
                  )}

                  <button
                    aria-label="Add to wishlist"
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-gray-600 shadow-sm transition hover:text-red-500"
                  >
                    <Heart size={18} />
                  </button>
                </div>

                <div className="p-4">
                  <a
                    href={`/products/${product.id}`}
                    className="block truncate text-sm font-bold transition hover:text-[#6424C8] sm:text-base"
                  >
                    {product.name}
                  </a>

                  <div className="mt-2 flex items-center gap-1 text-xs text-gray-500">
                    <Star
                      size={14}
                      className="fill-yellow-400 text-yellow-400"
                    />
                    <span className="font-bold text-gray-800">
                      {product.rating}
                    </span>
                    <span>({product.reviews} reviews)</span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="font-extrabold text-[#6424C8]">
                      {formatPrice(product.price)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        {formatPrice(product.oldPrice)}
                      </span>
                    )}
                  </div>

                  <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#6424C8] px-3 py-3 text-sm font-bold text-white transition hover:bg-[#4B159F]">
                    <ShoppingCart size={17} />
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="relative my-8 overflow-hidden rounded-[28px] bg-linear-to-r from-[#42139B] to-[#A12BCB] px-7 py-12 text-white sm:px-12">
          <div className="relative z-10 max-w-lg">
            <p className="font-bold text-[#FFD43B]">
              LIMITED-TIME OFFERS
            </p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">
              Big Deals.
              <span className="block text-[#FFD43B]">
                Bigger Savings!
              </span>
            </h2>
            <p className="mt-4 text-purple-100">
              Discover exciting deals on products you'll love.
            </p>
            <a
              href="#products"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#FFD43B] px-6 py-3 font-bold text-[#251044] transition hover:bg-yellow-300"
            >
              Explore Deals <ArrowRight size={18} />
            </a>
          </div>
         <div className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
            <div className="absolute inset-0 z-10 bg-linear-to-r from-[#6820B8] via-transparent to-transparent" />
            <img
              src={footerImage}
              alt="Shopping inspiration"
              className="h-full w-full object-cover object-center"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          <div className="absolute -bottom-24 right-20 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />
        </section>
      </main>

      {/* Footer */}
      <footer id="footer" className="bg-[#1C1232] px-5 py-10 text-white lg:px-10">
        <div className="mx-auto flex max-w-360 flex-col justify-between gap-6 sm:flex-row">
          <div>
            <h2 className="text-2xl font-extrabold">
              Shop<span className="text-[#FF9A45]">Ease</span>
            </h2>
            <p className="mt-3 max-w-sm text-sm text-purple-200">
              Your favourite destination for quality products and
              amazing shopping experiences.
            </p>
          </div>
          <p className="text-sm text-purple-200">
            © {new Date().getFullYear()} ShopEase. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Homepage;
