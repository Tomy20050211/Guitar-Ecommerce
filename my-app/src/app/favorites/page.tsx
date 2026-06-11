"use client";

import { useEffect, useState } from "react";
import { Spinner } from "@heroui/react";
import { Card } from "@/src/components/Card";
import { CardUIProps } from "@/src/types/CardUIProps";
import { getFavorites, toggleFavorite } from "@/src/services/shopping";

type FavoriteCard = Omit<CardUIProps, 'isFavorite' | 'onToggleFavorite'>;

type FavoriteApiItem = FavoriteCard & { _id: string };

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<CardUIProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const run = async () => {
      try {
        setLoading(true);
        const items = (await getFavorites()) as FavoriteApiItem[];
        if (!mounted) return;

        setFavorites(
          items.map((it) => ({
            _id: it._id,
            name: it.name,
            stock: it.stock,
            price: it.price,
            imageUrl: it.imageUrl,
            isFavorite: true,
            onToggleFavorite: async (_id: string) => {
              await toggleFavorite(_id);
              const updated = (await getFavorites()) as FavoriteApiItem[];
              if (!mounted) return;
              setFavorites(
                updated.map((x) => ({
                  _id: x._id,
                  name: x.name,
                  stock: x.stock,
                  price: x.price,
                  imageUrl: x.imageUrl,
                  isFavorite: true,
                  onToggleFavorite: async () => {},
                }))
              );
            },
          }))
        );
      } finally {
        if (mounted) setLoading(false);
      }
    };

    run();

    return () => {
      mounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <Spinner color="current" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
          Favoritos
        </h1>

        {favorites.length === 0 ? (
          <p className="text-white/70">No tienes favoritos todavía.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {favorites.map((f) => (
              <Card
                key={f._id}
                _id={f._id}
                name={f.name}
                stock={f.stock}
                price={f.price}
                imageUrl={f.imageUrl}
                isFavorite={true}
                onToggleFavorite={f.onToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

