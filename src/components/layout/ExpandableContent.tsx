"use client";

import { ReactNode } from "react";

interface ExpandableContentProps {
  readonly isOpen: boolean;
  readonly children: ReactNode;
  readonly className?: string;
  readonly spacing?: string;
  readonly onAnimatingChange?: (isAnimating: boolean) => void;
}

export function ExpandableContent({
  isOpen,
  children,
  className = "",
  spacing = "",
}: ExpandableContentProps) {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
        isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="overflow-hidden">
        <div className={`${spacing} ${className}`.trim()}>{children}</div>
      </div>
    </div>
  );
}
