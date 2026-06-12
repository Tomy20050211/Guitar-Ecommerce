"use client";

import { useRegister } from "@/src/hooks/useRegister";
import Link from "next/link";

export default function RegisterForm() {
  const {email,password,loading,error,setEmail,setPassword,handleSubmit} = useRegister();

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-4 py-10">
      <div className="w-full max-w-md rounded-lg border border-zinc-800 bg-zinc-900 p-8">
        <div className="mb-2 text-center">
          <h1 className="text-3xl font-bold text-white">
            Crear Cuenta
          </h1>

          <p className="mt-2 text-zinc-400">
            Regístrate para comenzar a comprar guitarras.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-zinc-300">
              Correo electrónico
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="
                w-full
                rounded-lg
                bg-zinc-800/40
                px-4
                py-3
                text-white
                placeholder:text-zinc-500
                outline-none
                transition
                ring-1
                ring-zinc-700
                focus:ring-2
                focus:ring-white
              "
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-zinc-300">
              Contraseña
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="
                w-full
                rounded-lg
                bg-zinc-800/40
                px-4
                py-3
                text-white
                placeholder:text-zinc-500
                outline-none
                transition
                ring-1
                ring-zinc-700
                focus:ring-2
                focus:ring-white
              "
            />
          </div>

          {error && (
            <div className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="
              mt-2
              w-full
              rounded-md
              bg-white
              px-4
              py-3
              font-semibold
              text-black
              transition
              hover:bg-zinc-200
              disabled:cursor-not-allowed
              disabled:opacity-70
            "
          >
            {loading ? "Registrando..." : "Registrarse"}
          </button>
        </form>

        <div className="mt-8 border-t border-zinc-800 pt-6 text-center">
          <p className="text-sm text-zinc-400">
            ¿Ya tienes una cuenta?{" "}
            <Link
              href="/login"
              className="font-semibold text-white hover:underline"
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}