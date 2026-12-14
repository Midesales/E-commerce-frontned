import { useEffect, useState } from "react";
import { authApiUrl } from "./api";
import {
  clearAuthenticatedUser,
  getAuthenticatedUser,
} from "./auth";
import Homepage from "./homepage";
import Login from "./login";
import Signup from "./signup";
import { AdminHomepage } from "./admin";
import ProductDetails from "./product-details";

function Redirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);

  return null;
}



export default function App() {
  const pathname = window.location.pathname;
  const user = getAuthenticatedUser();

  if (pathname === "/logout") {
    return <Logout />;
  }

  if (pathname === "/signup") {
    return <Signup />;
  }

  if (pathname === "/login") {
    if (user) {
      return <Redirect to={user.role === "admin" ? "/admin" : "/"} />;
    }
    return <Login />;
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  if (user.role === "admin") {
    return pathname === "/admin" ? (
      <AdminHomepage />
    ) : (
      <Redirect to="/admin" />
    );
  }

  const productRoute = pathname.match(/^\/products\/(\d+)$/);
  if (productRoute) {
    return <ProductDetails productId={Number(productRoute[1])} />;
  }

  return pathname === "/admin" ? <Redirect to="/" /> : <Homepage />;
}

function Logout() {
  const [error, setError] = useState("");

  useEffect(() => {
    async function logout() {
      try {
        const response = await fetch(authApiUrl("logout"), {
          method: "POST",
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error(`Logout failed (${response.status}). Please try again.`);
        }

        clearAuthenticatedUser();
        window.location.replace("/login");
      } catch (logoutError) {
        setError(
          logoutError instanceof Error
            ? logoutError.message
            : "Unable to log out. Please try again.",
        );
      }
    }

    void logout();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F8FC] px-5 text-[#17172B]">
      <section className="rounded-2xl bg-white p-8 text-center shadow-sm">
        {error ? (
          <>
            <p role="alert" className="text-sm text-red-600">
              {error}
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-[#6424C8] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4B159F]"
            >
              Try again
            </button>
          </>
        ) : (
          <p className="text-sm text-gray-500">Logging out...</p>
        )}
      </section>
    </main>
  );
}
