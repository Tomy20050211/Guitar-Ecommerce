import { CardProps } from "./CardProps";

export interface CardUIProps extends CardProps{
    isFavorite: boolean,
    onToggleFavorite: (_id: string) => void
}