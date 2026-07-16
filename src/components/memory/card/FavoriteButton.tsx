"use client";

import { Star } from "lucide-react";

import Button from "@/components/ui/button/Button";

type FavoriteButtonProps = {
  favorite: boolean;
  disabled?: boolean;
  onClick: () => void;
};

export default function FavoriteButton({
  favorite,
  disabled = false,
  onClick,
}: FavoriteButtonProps) {
  return (
    <Button
      type="button"
      variant="secondary"
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
      aria-label={
        favorite
          ? "Remover dos favoritos"
          : "Adicionar aos favoritos"
      }
      title={
        favorite
          ? "Remover dos favoritos"
          : "Adicionar aos favoritos"
      }
      className="flex h-10 w-10 items-center justify-center p-0"
    >
      <Star
        size={17}
        className={
          favorite
            ? "fill-yellow-400 text-yellow-400"
            : "text-zinc-300"
        }
      />
    </Button>
  );
}