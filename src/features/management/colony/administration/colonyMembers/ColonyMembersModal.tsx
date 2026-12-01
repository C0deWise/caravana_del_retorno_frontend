"use client";

import { useState } from "react";
import { UserIcon, XMarkIcon } from "@heroicons/react/24/solid";
import Spinner from "@/components/feedback/Spinner";
import { AnimatedList } from "@/components/common/AnimatedList";
import HorizontalSeparator from "@/components/layout/HorizontalSeparator";
import type { ColonyData } from "@/types/colony.types";
import { useColonyMembers } from "@/features/management/colony/hooks/useColonyMembers";
import { MemberListItem } from "./MemberListItem";

interface ColonyMembersModalProps {
  readonly colony: ColonyData;
  readonly onClose: () => void;
}

export function ColonyMembersModal({
  colony,
  onClose,
}: ColonyMembersModalProps) {
  const { members, isLoading, error, totalMembers } = useColonyMembers(
    colony.codigo,
  );
  const [expandedMemberId, setExpandedMemberId] = useState<number | null>(null);

  const toggleExpand = (id: number) => {
    setExpandedMemberId((prev) => (prev === id ? null : id));
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center py-10 gap-3">
          <Spinner size="lg" />
          <p className="text-sm font-medium text-text-muted animate-pulse">
            Recuperando información de miembros...
          </p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center p-6 text-center">
          <div className="w-14 h-14 bg-accent-red/10 rounded-full flex items-center justify-center mb-3">
            <XMarkIcon className="w-7 h-7 text-accent-red" />
          </div>
          <p className="text-sm text-red-600">{error}</p>
        </div>
      );
    }

    if (members.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center p-8 text-center">
          <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-3">
            <UserIcon className="w-7 h-7 text-text-muted" />
          </div>
          <p className="text-sm text-text-muted font-medium">
            Esta colonia no tiene miembros registrados aún.
          </p>
        </div>
      );
    }

    return (
      <AnimatedList
        items={members}
        keyExtractor={(member) => member.id.toString()}
        containerClassName="w-full space-y-1.5 sm:space-y-2.5"
        innerScrollClassName="px-0 pb-2"
        renderItem={(member) => (
          <MemberListItem
            member={member}
            isExpanded={expandedMemberId === member.id}
            onToggle={toggleExpand}
          />
        )}
      />
    );
  };

  return (
    <div className="space-y-2.5 sm:space-y-4">
      <div className="h-1 w-full rounded-full overflow-hidden">
        <HorizontalSeparator />
      </div>

      {!isLoading && !error ? (
        <div className="relative">
          <span className="absolute -top-1 -right-3 sm:-top-1 sm:right-4 z-10 inline-flex items-center px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white border border-secondary/30 text-secondary text-[11px] sm:text-xs font-bold shadow-sm">
            {totalMembers} {totalMembers === 1 ? "miembro" : "miembros"}
          </span>
          <div className="max-h-[58dvh] overflow-y-auto pt-1 sm:pt-2">
            {renderContent()}
          </div>
        </div>
      ) : (
        <div className="max-h-[58dvh] overflow-y-auto pr-1">
          {renderContent()}
        </div>
      )}

      <button
        type="button"
        onClick={onClose}
        className="w-full py-3 rounded-xl font-medium border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-all cursor-pointer"
      >
        Cerrar
      </button>
    </div>
  );
}
