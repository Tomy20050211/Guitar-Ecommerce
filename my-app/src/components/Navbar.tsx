import Link from "next/link";

export const Navbar = () => {
  return (
    <nav className="bg-black text-white shadow-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <h1 className="text-xl font-bold">
          Guitar Shop
        </h1>

        <ul className="flex items-center gap-6">
          <li>
            <Link
              href="/"
              className="transition hover:text-gray-300"
            >
              Inicio
            </Link>
          </li>


          <li>
            <Link
              href="/favorites"
              className="transition hover:text-gray-300"
            >
              Favoritos
            </Link>
          </li>

          <li>
            <Link
              href="/cart"
              className="transition hover:text-gray-300"
            >
              Carrito
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};