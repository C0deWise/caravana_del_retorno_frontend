"use client";

import { useEffect, useState, useId } from "react";
import Select, {
  components,
  ClearIndicatorProps,
  DropdownIndicatorProps,
  IndicatorsContainerProps,
  Props as SelectProps,
  GroupBase,
  OnChangeValue,
  ActionMeta,
} from "react-select";
import { ChevronDownIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { getSelectStyles, SelectOption } from "./select.styles";
import { SelectSearchModal } from "./SelectSearchModal";

interface SelectFieldProps<
  Option = SelectOption,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>
> extends Omit<SelectProps<Option, IsMulti, Group>, "styles"> {
  readonly label?: string;
  readonly hasError?: boolean;
  readonly errorMessage?: string;
  readonly errorClassName?: string;
}

const DropdownIndicator = <Option, IsMulti extends boolean, Group extends GroupBase<Option>>(
  props: DropdownIndicatorProps<Option, IsMulti, Group>
) => {
  return (
    <div className="flex items-center justify-center px-2 pointer-events-none">
      <ChevronDownIcon
        className={`h-4 w-4 transition-transform duration-300 text-text-muted ${
          props.selectProps.menuIsOpen ? "rotate-180" : "rotate-0"
        }`}
      />
    </div>
  );
};

const ClearIndicator = <Option, IsMulti extends boolean, Group extends GroupBase<Option>>(
  props: ClearIndicatorProps<Option, IsMulti, Group>
) => {
  return (
    <components.ClearIndicator {...props}>
      <XMarkIcon className="h-4 w-4 text-text-muted hover:text-danger transition-colors" />
    </components.ClearIndicator>
  );
};

const IndicatorsContainer = <Option, IsMulti extends boolean, Group extends GroupBase<Option>>(
  props: IndicatorsContainerProps<Option, IsMulti, Group>
) => {
  const { selectProps, hasValue } = props;
  const showCustomClear = selectProps.isClearable && !hasValue && selectProps.inputValue;

  return (
    <components.IndicatorsContainer {...props}>
      {showCustomClear && (
        <button
          type="button"
          className="flex items-center justify-center p-2 cursor-pointer group"
          onMouseDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            selectProps.onInputChange?.("", {
              action: "input-change",
              prevInputValue: selectProps.inputValue || "",
            });
          }}
        >
          <XMarkIcon className="h-4 w-4 text-text-muted group-hover:text-danger transition-colors" />
        </button>
      )}
      {props.children}
    </components.IndicatorsContainer>
  );
};

export function SelectField<
  Option = SelectOption,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>
>({ label, hasError, errorMessage, errorClassName = "absolute -bottom-5 left-1", ...props }: Readonly<SelectFieldProps<Option, IsMulti, Group>>) {
  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  const instanceId = useId();

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    const timer = setTimeout(() => {
      setMounted(true);
      checkMobile();
    }, 0);
    window.addEventListener("resize", checkMobile);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const useMobileSearchModal =
    mounted && isMobile && props.isSearchable !== false && !props.isMulti && !props.isDisabled;

  const getOptionLabel = (opt: Option): string => {
    if (props.getOptionLabel) return props.getOptionLabel(opt);
    return String((opt as { label?: unknown })?.label ?? "");
  };

  const getOptionValue = (opt: Option): string => {
    if (props.getOptionValue) return props.getOptionValue(opt);
    return String((opt as { value?: unknown })?.value ?? "");
  };

  const handleMobileSelect = (option: Option | null) => {
    if (!props.onChange) return;
    const actionMeta = (option
      ? { action: "select-option", option }
      : { action: "clear", removedValues: props.value ? [props.value] : [] }) as unknown as ActionMeta<Option>;
    props.onChange(option as OnChangeValue<Option, IsMulti>, actionMeta);
  };

  const selectElement = (
    <Select
      instanceId={instanceId}
      styles={getSelectStyles<Option, IsMulti, Group>(hasError || !!errorMessage)}
      placeholder="Selecciona..."
      noOptionsMessage={() => "Sin opciones"}
      menuPortalTarget={mounted ? document.body : null}
      menuPosition="fixed"
      maxMenuHeight={314}
      closeMenuOnScroll={(event) => {
        const target = event.target;
        if (!(target instanceof Element)) return true;
        return !target.closest("[id^='react-select-'][id$='-listbox']");
      }}
      components={{
        DropdownIndicator,
        ClearIndicator,
        IndicatorsContainer,
      }}
      {...props}
      {...(useMobileSearchModal ? { menuIsOpen: false, isSearchable: false } : {})}
    />
  );

  return (
    <div className={`relative transition-opacity duration-300 ${props.isDisabled ? "opacity-40 pointer-events-none select-none" : ""}`}>
      {label && (
        <label
          htmlFor={props.inputId || props.id}
          className="block text-sm font-medium text-text mb-1.5"
        >
          {label}
        </label>
      )}
      {useMobileSearchModal ? (
        <div className="relative">
          <div className="pointer-events-none">{selectElement}</div>
          <button
            type="button"
            onClick={() => setIsSearchModalOpen(true)}
            aria-label={label || (typeof props.placeholder === "string" ? props.placeholder : "Seleccionar opción")}
            className="absolute inset-0 z-10 w-full h-full cursor-pointer bg-transparent rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <SelectSearchModal<Option, Group>
            isOpen={isSearchModalOpen}
            onClose={() => setIsSearchModalOpen(false)}
            title={label || (typeof props.placeholder === "string" ? props.placeholder : "Seleccionar")}
            options={props.options}
            selectedOption={(props.value as Option | null) ?? null}
            onSelect={handleMobileSelect}
            isClearable={Boolean(props.isClearable)}
            isLoading={Boolean(props.isLoading)}
            onSearchChange={(q) =>
              props.onInputChange?.(q, {
                action: "input-change",
                prevInputValue: props.inputValue || "",
              })
            }
            emptyMessage={typeof props.noOptionsMessage === "function" ? String(props.noOptionsMessage({ inputValue: "" }) ?? "Sin opciones") : "Sin opciones"}
            getLabel={getOptionLabel}
            getValue={getOptionValue}
          />
        </div>
      ) : (
        selectElement
      )}
      {(hasError || errorMessage) && errorMessage && (
        <p className={`text-accent-red text-xs font-medium z-10 ${errorClassName}`}>{errorMessage}</p>
      )}
    </div>
  );
}
