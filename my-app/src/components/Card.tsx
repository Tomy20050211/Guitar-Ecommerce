import { CardUIProps } from "../types/CardUIProps"

export const Card = ({_id, name, stock, price, imageUrl, isFavorite, onToggleFavorite}: CardUIProps) =>{
    return(
        <div className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-sm transition hover:-translate-y-0.5 hover:bg-white/10">
            <div className="relative">
                <img
                    src={imageUrl}
                    alt={name}
                    className="h-48 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
            </div>

            <div className="space-y-2 p-5">
                <h3 className="text-lg font-semibold leading-tight text-white">
                    {name}
                </h3>
                <p>Price: {price}</p>
                <p className="text-sm text-white/70">Stock: {stock}</p>

                {/* No agrega botones nuevos; se mantiene la lógica existente */}
                <button
                    className="mt-3 hidden"
                    onClick={() => onToggleFavorite(_id)}
                >
                    {isFavorite ? "⭐ Favorite" : "🤍 Add favorite"}
                </button>
            </div>
        </div>
    )
}

