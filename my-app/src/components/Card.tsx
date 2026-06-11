import { CardUIProps } from "../types/CardUIProps";
import { Button } from "@heroui/react";
import { Ellipsis } from "@gravity-ui/icons";
import {ShoppingBasket , Heart } from "@gravity-ui/icons";
import { ToggleButton } from "@heroui/react";



export const Card = ({
  _id,
  name,
  stock,
  price,
  imageUrl,
  isFavorite,
  onToggleFavorite,
}: CardUIProps) => {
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

                    <p className="text-white">
                        Price: ${price}
                    </p>

                    <p className="text-sm text-white/70">
                        Stock: {stock}
                    </p>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4">
                    <Button className="bg-white/10 text-white">
                        Comprar
                    </Button>

                    <Button
                        isIconOnly
                        variant="tertiary"
                        className="bg-white/10 text-white"
                    >
                        <Ellipsis />
                    </Button>

                    <ToggleButton
                      isSelected={isFavorite}
                      isIconOnly
                      aria-label="Like"
                      className="bg-black"
                      onChange={() => onToggleFavorite(_id)}
                    >
                      <Heart />
                    </ToggleButton>
                    <ToggleButton isIconOnly aria-label="Cart" className="bg-black">
                      <ShoppingBasket />
                    </ToggleButton>
                </div>
            </div>
        </div>
    );
};