export const addToCart = async (id: string) => {
  await fetch("/api/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId: id,
    }),
  });
};

export const addFavorite = async (id: string) => {
  await fetch("/api/favorites", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId: id,
    }),
  });
};

export const removeFavorite = async (id: string) => {
  await fetch("/api/favorites", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId: id,
    }),
  });
};

type FavoriteItem = { _id: string };

export const toggleFavorite = async (id: string) => {
  const current = (await getFavorites()) as FavoriteItem[];
  const exists = current.some((x) => x._id === id);

  if (exists) {
    await removeFavorite(id);
    return;
  }

  await addFavorite(id);
};

export const getFavorites = async () => {
  const res = await fetch("/api/favorites", {
    method: "GET",
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Error al obtener favoritos");
  }

  return await res.json();
};

