import { ReactNode, ComponentType } from "react";
import { CopyableAction } from "@/components/common/CopyableAction";
import { MarqueeText } from "@/components/common/MarqueeText";

interface MemberDetailCardProps {
  readonly label: string;
  readonly value: string | null | undefined;
  readonly icon: ComponentType<{ className?: string }>;
  readonly copyValue?: string | null;
  readonly fullWidth?: boolean;
  readonly className?: string;
  readonly children?: ReactNode;
}

export function MemberDetailCard({
  label,
  value,
  icon: Icon,
  copyValue,
  fullWidth = false,
  className = "",
  children,
}: MemberDetailCardProps) {
  const content = children || value || "N/A";

  return (
    <div className={`flex flex-col gap-1 bg-white/90 p-2.5 rounded-xl border border-gray-200/70 shadow-2xs ${fullWidth ? "sm:col-span-2" : ""} ${className}`}>
      <p className="text-[10px] font-bold text-text-muted uppercase tracking-wide leading-none mb-0.5">{label}</p>
      {copyValue ? (
        <CopyableAction 
          valueToCopy={copyValue} 
          icon={Icon}
          iconClassName="w-4 h-4 text-primary/60 shrink-0"
          contentClassName="text-xs font-semibold text-text min-w-0 flex-1"
        >
          <MarqueeText text={String(content)} />
        </CopyableAction>
      ) : (
        <div className="flex items-center gap-2 min-w-0">
          <Icon className="w-4 h-4 text-primary/60 shrink-0" />
          <div className="min-w-0 flex-1 text-xs font-semibold text-text capitalize">
            <MarqueeText text={String(content)} />
          </div>
        </div>
      )}
    </div>
  );
}
