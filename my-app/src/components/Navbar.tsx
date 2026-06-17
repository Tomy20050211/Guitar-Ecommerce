"use client";

import Link from "next/link";
import { Button } from "@heroui/react";
import { useAuth } from "../hooks/useIsLogin";

export const Navbar = () => {
  const { isLogin, email } = useAuth();

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-black text-white">

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 border-b border-white/30">
        <h1 className="text-xl font-bold">Guitar Shop</h1>

        <ul className="flex items-center gap-6">
          <li>
            <Link href="/" className="transition hover:text-gray-300">
              Inicio
            </Link>
          </li>

          <li>
            <Link href="/favorites" className="transition hover:text-gray-300">
              Favoritos
            </Link>
          </li>

          <li>
            <Link href="/cart" className="transition hover:text-gray-300">
              Carrito
            </Link>
          </li>

          <li>
            {isLogin ? (
              <Button className="bg-white text-black">{email || ""}</Button>
            ) : (
              <Button className="bg-white text-black">
                <Link
                  href="/register"
                  className="transition hover:text-gray-300"
                >
                  Registrarse
                </Link>
              </Button>
            )}
          </li>
        </ul>
      </div>
    </nav>
  );
};
