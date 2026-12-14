import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { isAuthUser, setAuthenticatedUser } from "./auth";
import { authApiUrl } from "./api";
import GoogleLogo from "./google-logo";

function Login() {
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleSubmit(event: any) {
        event.preventDefault();
        setError("");
        setIsSubmitting(true);

        const formData = new FormData(event.currentTarget);
        const email = String(formData.get("email") ?? "").trim();
        const password = String(formData.get("password") ?? "");

        try {
            const response = await fetch(authApiUrl("login"), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ email, password }),
            });
            const result: unknown = await response.json();

            if (!response.ok) {
                const message =
                    typeof result === "object" &&
                    result !== null &&
                    "message" in result &&
                    typeof result.message === "string"
                        ? result.message
                        : `Login failed (${response.status}).`;
                throw new Error(message);
            }

            if (
                typeof result !== "object" ||
                result === null ||
                !("user" in result) ||
                !isAuthUser(result.user)
            ) {
                throw new Error("The login response did not contain a valid user.");
            }

            setAuthenticatedUser(result.user);
            window.location.assign(result.user.role === "admin" ? "/admin" : "/");
        } catch (loginError) {
            setError(
                loginError instanceof Error
                    ? loginError.message
                    : "Unable to log in. Please try again.",
            );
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
                <div className="relative min-h-75 overflow-hidden rounded-[28px] bg-[#F0E9FC] sm:min-h-105 lg:min-h-130">
                    <img
                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&auto=format&fit=crop&q=85"
                        alt="Shopping online with a phone"
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                </div>

                <section className="mx-auto w-full max-w-md py-4 lg:py-0">
                    <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                        Log in to ShopEase
                    </h1>
                    <p className="mt-2 text-sm text-gray-500">
                        Enter your details below.
                    </p>

                    <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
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
                                autoComplete="current-password"
                                placeholder="Password"
                                required
                                className="w-full border-0 border-b border-gray-300 bg-transparent px-0 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#6424C8] focus:ring-0"
                            />
                        </label>

                        <div className="flex items-center justify-between gap-4 pt-1">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-lg cursor-pointer bg-[#6424C8] px-8 py-3 text-sm font-bold text-white transition hover:bg-[#4B159F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6424C8]"
                            >
                                {isSubmitting ? "Logging in..." : "Log In"}
                            </button>
                            <a
                                href="/forgot-password"
                                className="text-sm font-medium text-[#6424C8] transition hover:text-[#4B159F]"
                            >
                                Forgot Password?
                            </a>
                        </div>
                        {error && (
                            <p role="alert" className="text-sm font-medium text-red-600">
                                {error}
                            </p>
                        )}
                        <button
                            type="button"
                            className="flex cursor-pointer w-full items-center justify-center gap-3 rounded-lg border border-gray-300 px-5 py-3 text-sm font-semibold transition hover:bg-gray-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6424C8]"
                        >
                            <GoogleLogo />
                            Log in with Google
                        </button>
                    </form>
                    <p className="mt-7 text-center text-sm text-gray-600">
                        Don't have an account?{" "}
                        <a href="/signup" className="font-bold text-[#6424C8] underline underline-offset-4">
                            Sign Up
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

export default Login;