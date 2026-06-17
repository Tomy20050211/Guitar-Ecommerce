import { CardUIProps } from "../types/CardUIProps";
import { Button } from "@heroui/react";
import { Ellipsis, ShoppingBasket, Heart } from "@gravity-ui/icons";
import { ToggleButton } from "@heroui/react";
import { useAuth } from "../hooks/useIsLogin";
import { useRouter } from "next/navigation";

export const Card = ({_id, name,description,stock,price, imageUrl,}: CardUIProps) => {
    const { isLogin, email } = useAuth();
    const router = useRouter();

  const handleBuy = async () => {
    if (!isLogin) {
      router.push("/login");
      return;
    }

    // Si el usuario está logueado, agregamos al carrito.
    // (Esto mantiene el flow sin spaghetti: lógica simple por componente.)
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: _id }),
      });

      if (!res.ok) throw new Error("Error agregando al carrito");

      // Si tienes navegación de carrito, descomenta:
      // router.push("/cart");
    } catch (e) {
      console.error(e);
    }
  };



  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/10">

            <div className="relative">
                <img
                    src={imageUrl}
                    alt={name}
                    className="h-48 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="space-y-2">
                    <h3 className="text-lg font-semibold leading-tight text-white">
                        {name}
                    </h3>

                    {description ? (
                      <p className="line-clamp-3 text-sm text-white/70">
                        {description}
                      </p>
                    ) : null}

                    <p className="text-white">
                        Price: ${price}
                    </p>

                    <p className="text-sm text-white/70">
                        Stock: {stock}
                    </p>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4">
                    <Button
                      onClick={handleBuy}
                      className="bg-white/10 text-white"
                    >
                      {isLogin ? "Comprar" : "Comprar"}
                    </Button>




                    <Button
                        isIconOnly
                        variant="tertiary"
                        className="bg-white/10 text-white"
                    >
                        <Ellipsis />
                    </Button>
                     <ToggleButton isIconOnly aria-label="Cart" className="bg-black">
                      <Heart/>
                    </ToggleButton>


                    <ToggleButton isIconOnly aria-label="Cart" className="bg-black">
                      <ShoppingBasket />
                    </ToggleButton>
                </div>
            </div>
        </div>
    );
};