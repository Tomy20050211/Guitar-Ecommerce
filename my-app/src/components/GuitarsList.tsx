"use client";

import { Spinner } from '@heroui/react';
import { useEffect, useMemo, useState } from 'react';
import { useGuitars } from "../hooks/useGuitars";
import { Card } from "./Card";
import { CardUIProps } from "../types/CardUIProps";
import { getFavorites, toggleFavorite } from "../services/shopping";

export const GuitarsList = () => {
    const { guitars, loading, refetch } = useGuitars();
    const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());


    const handleToggleFavorite = async (id: string) => {
        await toggleFavorite(id);
        // refresca la lista de favoritos y (opcional) guitarras
        const fav = await getFavorites();
        setFavoriteIds(new Set(fav.map((x: { _id: string }) => x._id)));
        // refetch de guitarras por si necesitas re-render; no rompe nada
        refetch();
    };

    const favoritesKey = useMemo(() => {
        // no-op, ayuda a evitar dependencias raras
        return guitars.length;
    }, [guitars.length]);

    useEffect(() => {
        let mounted = true;

        const run = async () => {
            const fav = await getFavorites();
            if (!mounted) return;
            setFavoriteIds(new Set(fav.map((x: { _id: string }) => x._id)));
        };

        run();
        return () => {
            mounted = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [favoritesKey]);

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
                            isFavorite={favoriteIds.has(guitar._id)}
                            onToggleFavorite={() => handleToggleFavorite(guitar._id)}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}


