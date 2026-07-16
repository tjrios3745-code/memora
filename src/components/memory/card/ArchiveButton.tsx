"use client";

import { Archive, ArchiveRestore } from "lucide-react";

import Button from "@/components/ui/button/Button";

type ArchiveButtonProps = {
  archived: boolean;
  disabled?: boolean;
  onClick: () => void;
};

export default function ArchiveButton({
  archived,
  disabled = false,
  onClick,
}: ArchiveButtonProps) {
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
        archived
          ? "Restaurar memória"
          : "Arquivar memória"
      }
      title={
        archived
          ? "Restaurar memória"
          : "Arquivar memória"
      }
      className="flex h-10 w-10 items-center justify-center p-0"
    >
      {archived ? (
        <ArchiveRestore
          size={17}
          className="text-green-400"
        />
      ) : (
        <Archive
          size={17}
          className="text-zinc-300"
        />
      )}
    </Button>
  );
}