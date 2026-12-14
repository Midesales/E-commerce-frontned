import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { authApiUrl } from "./api";
import GoogleLogo from "./google-logo";

function Signup() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: any) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    try {
      const response = await fetch(authApiUrl("register"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : `Signup failed (${response.status}).`;
        throw new Error(message);
      }

      setSuccess(true);
    } catch (signupError) {
      setError(
        signupError instanceof Error
          ? signupError.message
          : "Unable to create your account. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-white text-[#17172B]">
      <header className="sticky top-0 z-50 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-360 items-center justify-between gap-5 px-5 py-4 lg:px-10">
          <a href="/" className="flex shrink-0 items-center gap-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF7A24] text-white">
              <ShoppingCart size={22} />
            </span>
            <span className="text-xl font-extrabold tracking-tight">
              Shop<span className="text-[#6424C8]">Ease</span>
            </span>
          </a>

         
        </div>
      </header>

      <main className="mx-auto grid max-w-360 items-center gap-10 px-5 py-10 md:gap-14 lg:min-h-162.5 lg:grid-cols-2 lg:px-10 lg:py-14">
        <div className="relative min-h-74 overflow-hidden rounded-[28px] bg-[#F0E9FC] sm:min-h-105 lg:min-h-130">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&auto=format&fit=crop&q=85"
            alt="Shopping online with a phone"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#251044]/75 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 max-w-lg p-7 text-white sm:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#FFD43B]">
              Welcome to ShopEase
            </p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
              Everything you love, all in one place.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
              Create an account and discover great finds, exclusive deals, and
              a better way to shop.
            </p>
          </div>
        </div>

        <section className="mx-auto w-full max-w-md py-4 lg:py-0">
          <p className="text-sm font-bold text-[#FF7A24]">Join ShopEase</p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Create an account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Enter your details below to get started.
          </p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block">
              <span className="sr-only">Name</span>
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Name"
                required
                className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#6424C8] focus:ring-0"
              />
            </label>
            <label className="block">
              <span className="sr-only">Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Email"
                required
                className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#6424C8] focus:ring-0"
              />
            </label>
            <label className="block">
              <span className="sr-only">Password</span>
              <input
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="Password"
                required
                className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#6424C8] focus:ring-0"
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting || success}
              className="w-full cursor-pointer rounded-lg bg-[#6424C8] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#4B159F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6424C8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Creating account..." : "Create Account"}
            </button>
            {error && (
              <p role="alert" className="text-sm font-medium text-red-600">
                {error}
              </p>
            )}
            {success && (
              <p role="status" className="text-sm font-medium text-green-700">
                Account created successfully.{" "}
                <a href="/login" className="font-bold underline">
                  Log in
                </a>
              </p>
            )}
            <button
              type="button"
              className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold transition hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6424C8]"
            >
              <GoogleLogo />
              Sign up with Google
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <a href="/login" className="font-bold text-[#6424C8] underline underline-offset-4">
              Log in
            </a>
          </p>
        </section>
      </main>

      <footer className="bg-[#1C1232] px-5 py-8 text-white lg:px-10">
        <div className="mx-auto flex max-w-360 flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-extrabold">
              Shop<span className="text-[#FF9A45]">Ease</span>
            </h2>
            <p className="mt-1 text-sm text-purple-200">
              Your favourite destination for quality products.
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

export default Signup;
