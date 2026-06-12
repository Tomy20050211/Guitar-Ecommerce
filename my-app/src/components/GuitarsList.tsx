"use client";

import { Spinner } from '@heroui/react';
import { useGuitars } from "../hooks/useGuitars";
import { Card } from "./Card";
import { CardUIProps } from "../types/CardUIProps";
export const GuitarsList = () => {
  const { guitars, loading } = useGuitars();

  if (loading)
    return (
      <div className="flex h-screen items-center justify-center bg-black text-white">
        <Spinner color="current" />
      </div>
    );

  return (
    <div className="min-h-[60vh] bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {guitars.map((guitar: CardUIProps) => (
            <Card
              key={guitar._id}
              _id={guitar._id}
              name={guitar.name}
              stock={guitar.stock}
              price={guitar.price}
              imageUrl={guitar.imageUrl}
           
            />
          ))}
        </div>
      </div>
    </div>
  );
};




