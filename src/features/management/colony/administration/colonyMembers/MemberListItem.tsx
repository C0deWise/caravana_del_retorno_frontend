import { UserIcon, ChevronDownIcon, CakeIcon, IdentificationIcon, CalendarDaysIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/solid";
import { MarqueeText } from "@/components/common/MarqueeText";
import { UserRoleTag } from "@/features/management/colony/components/UserRoleTag";
import { calculateAge } from "@/utils/formatting";
import { CODE_TO_ROLE } from "@/types/user.types";
import { ColonyMember } from "../../types/colony-members.types";
import { MemberDetailCard } from "./MemberDetailCard";

interface MemberListItemProps {
  readonly member: ColonyMember;
  readonly isExpanded: boolean;
  readonly onToggle: (id: number) => void;
}

export function MemberListItem({ member, isExpanded, onToggle }: MemberListItemProps) {
  const roleName = CODE_TO_ROLE[member.role];
  const isAdmin = roleName === "admin";

  return (
    <div 
      className={`group flex flex-col rounded-2xl border transition-all duration-200 overflow-hidden ${
        isExpanded 
          ? "bg-primary/5 border-primary/25 shadow-sm" 
          : "bg-white/80 border-gray-200/70 hover:bg-white shadow-xs"
      }`}
    >
      <button 
        type="button"
        onClick={() => onToggle(member.id)}
        className="flex items-center gap-3 p-3 w-full text-left transition-colors cursor-pointer"
      >
        <div className="relative shrink-0">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 ${
            isExpanded ? "bg-primary text-white" : "bg-primary/10 text-primary"
          }`}>
            {member.nombre ? (
              <span className="text-sm font-bold">
                {member.nombre.charAt(0)}{member.apellido?.charAt(0)}
              </span>
            ) : (
              <UserIcon className="w-5 h-5" />
            )}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <MarqueeText 
            text={`${member.nombre} ${member.apellido}`}
            className={`text-sm font-bold transition-colors ${
              isExpanded ? "text-primary" : "text-text group-hover:text-primary"
            }`}
          />
          <div className="mt-1">
            <UserRoleTag roleId={member.role} />
          </div>
        </div>

        <ChevronDownIcon className={`w-4 h-4 shrink-0 text-text-muted transition-transform duration-200 ${
          isExpanded ? "rotate-180 text-primary" : ""
        }`} />
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden px-3">
          <div className={`py-3 grid gap-2 border-t border-primary/10 ${isAdmin ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-[1.4fr_1fr]"}`}>
            {!isAdmin && (
              <>
                <MemberDetailCard 
                  label="Identificación"
                  value={`${member.tipo_doc} ${member.documento}`}
                  icon={IdentificationIcon}
                  className="col-span-2 sm:col-span-1"
                />

                <MemberDetailCard 
                  label="Edad"
                  value={`${calculateAge(member.fecha_nacimiento)} años`}
                  icon={CakeIcon}
                  className="sm:order-4"
                />

                <MemberDetailCard 
                  label="Nacimiento"
                  value={member.fecha_nacimiento}
                  icon={CalendarDaysIcon}
                  className="sm:order-6"
                />

                <MemberDetailCard 
                  label="Género"
                  value={member.genero}
                  icon={UserIcon}
                  className="sm:order-2"
                />

                <MemberDetailCard 
                  label="Celular"
                  value={member.celular}
                  copyValue={member.celular}
                  icon={PhoneIcon}
                  className="sm:order-3"
                />
              </>
            )}

            <MemberDetailCard 
              label="Correo Electrónico"
              value={member.correo || 'No registrado'}
              copyValue={member.correo}
              icon={EnvelopeIcon}
              className="col-span-2 sm:col-span-1 sm:order-5"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
