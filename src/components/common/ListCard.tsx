"use client";

import { ReactNode } from "react";

export interface ListCardProps {
  readonly index: number;
  readonly icon: ReactNode;
  readonly iconBadge?: ReactNode;
  readonly badgeConfig?: {
    readonly color?: string;
    readonly title?: string;
    readonly show?: boolean;
  };
  readonly title: ReactNode;
  readonly subtitle?: ReactNode;
  readonly actions?: ReactNode;
  readonly showIndex?: boolean;
}

export default function ListCard({
  index,
  icon,
  iconBadge,
  badgeConfig,
  title,
  subtitle,
  actions,
  showIndex = true,
}: ListCardProps) {
  const finalBadge =
    iconBadge ??
    (badgeConfig?.show ? (
      <span
        className="absolute -top-1.5 -right-1.5 flex h-4 w-4"
        title={badgeConfig.title}
      >
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full ${badgeConfig.color ?? "bg-secondary"} opacity-75`}
        />
        <span
          className={`relative inline-flex h-4 w-4 rounded-full border-2 border-white ${badgeConfig.color ?? "bg-secondary"}`}
        />
      </span>
    ) : undefined);

  return (
    <div className="flex items-stretch overflow-hidden rounded-2xl border border-gray-200/70 bg-white/80 hover:bg-white shadow-sm hover:shadow-md transition-all duration-200">
      {showIndex && (
        <div className="flex w-10 sm:w-14 shrink-0 items-center justify-center border-r border-primary/15 bg-primary/5">
          <span className="select-none text-base sm:text-xl font-bold text-primary/80">
            {index + 1}
          </span>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col lg:flex-row lg:items-center gap-3 lg:gap-4 p-3.5 sm:p-4">
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
          <div className="relative flex h-11 w-11 sm:h-13 sm:w-13 shrink-0 items-center justify-center rounded-xl bg-linear-to-tl from-primary/90 to-secondary/90 shadow-sm">
            {icon}
            {finalBadge}
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <h3 className="text-base sm:text-lg lg:text-xl font-bold text-primary truncate">
              {title}
            </h3>

            {subtitle && (
              <div className="mt-0.5 text-xs sm:text-sm text-text-muted truncate">
                {typeof subtitle === "string" ? (
                  <span className="font-medium text-secondary">{subtitle}</span>
                ) : (
                  subtitle
                )}
              </div>
            )}
          </div>
        </div>

        {actions && (
          <div className="flex flex-wrap lg:flex-nowrap shrink-0 items-center justify-end gap-2 sm:gap-2.5 pt-2.5 lg:pt-0 border-t lg:border-t-0 border-gray-200/70">
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}
