"use client";

import type { ReactNode } from "react";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";

interface AdminPanelHeaderProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly count: number;
  readonly action: ReactNode;
  readonly children?: ReactNode;
}

export function AdminPanelHeader({
  eyebrow = "Administración",
  title,
  count,
  action,
  children,
}: AdminPanelHeaderProps) {
  const countLabel = `${count} ${count === 1 ? "registro" : "registros"}`;

  return (
    <div className="shrink-0 relative z-20 px-4 pt-6 sm:px-6 sm:pt-4 md:px-8 md:pt-5">
      <header className="relative p-4 sm:p-5 md:p-6 rounded-2xl bg-white/75 backdrop-blur-md border border-white/70 shadow-md">
        {/* Pill flotante de registros en móvil */}
        <span className="sm:hidden absolute -top-4 -right-2 inline-flex items-center px-2.5 py-0.5 rounded-full bg-white border border-secondary/30 text-secondary text-[11px] font-bold shadow-sm">
          {countLabel}
        </span>

        {/* Móvil (< sm): Izquierda (Eyebrow + Título), Derecha (Botón) */}
        <div className="flex sm:hidden items-stretch justify-between gap-3">
          <div className="flex flex-col justify-center min-w-0">
            <span className="text-[11px] font-semibold text-text-muted uppercase tracking-wider leading-none mb-1">
              {eyebrow}
            </span>
            <h1 className="text-2xl font-black text-primary leading-none">
              {title}
            </h1>
          </div>

          <div className="flex shrink-0">{action}</div>
        </div>

        {/* Tablet y Desktop (sm+): Título + pill en la misma línea */}
        <div className="hidden sm:flex items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider block">
              {eyebrow}
            </span>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-black text-primary leading-tight">
                {title}
              </h1>
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-bold shrink-0">
                {countLabel}
              </span>
            </div>
          </div>

          <div className="shrink-0">{action}</div>
        </div>

        <div className="h-1 w-full rounded-full overflow-hidden mt-3.5">
          <HorizontalSeparator />
        </div>

        {children && <div className="mt-3.5">{children}</div>}
      </header>
    </div>
  );
}
