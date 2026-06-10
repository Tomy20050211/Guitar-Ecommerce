"use client";

import { Input, Spinner } from '@heroui/react';
import { useGuitars } from "../hooks/useGuitars";
import { Card } from "./Card";
import { CardUIProps } from "../types/CardUIProps";

export const GuitarsList = () => {
    const { guitars, loading } = useGuitars()


  if (loading)
  return (
    
    <div className="flex items-center gap-4 bg-black">
      <Spinner />
    </div>
  );


    return (
        <div className="min-h-[60vh] bg-black text-white">
            <div className="mx-auto max-w-7xl px-6 py-10">
                <h1 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Guitars
                </h1>
      

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {guitars.map((guitar: CardUIProps) => (
                        <Card
                            key={guitar._id}
                            _id={guitar._id}
                            name={guitar.name}
                            stock={guitar.stock}
                            price={guitar.price}
                            imageUrl={guitar.imageUrl}
                            isFavorite={false}
                            onToggleFavorite={() => { }}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}


