"use client";

import { PlusIcon } from "@heroicons/react/24/solid";

interface CreateButtonProps {
  readonly label: string;
  readonly mobileLabel?: string;
  readonly onClick: () => void;
  readonly title?: string;
}

export function CreateButton({ label, mobileLabel, onClick, title }: CreateButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-full sm:h-auto items-center justify-center gap-1.5 sm:gap-2.5 px-3.5 py-2 sm:px-5 sm:py-3 bg-accent-green text-text-inverse hover:opacity-90 rounded-xl text-xs sm:text-base font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
      title={title ?? label}
    >
      <PlusIcon className="w-4 h-4 sm:w-6 sm:h-6" />
      {mobileLabel ? (
        <>
          <span className="sm:hidden">{mobileLabel}</span>
          <span className="hidden sm:inline">{label}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </button>
  );
}
