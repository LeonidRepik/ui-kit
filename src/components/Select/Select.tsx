import type { ComponentPropsWithoutRef } from "react";
import { useId } from "react";

import "./Select.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type SelectOption = {
  label: string;
  value: string;
};

export type SelectProps = ComponentPropsWithoutRef<"select"> &
  UIStateProps & {
    label?: string;
    helperText?: string;
    options: SelectOption[];
    variant?: UIVariant;
  };

export function Select({
  label,
  helperText,
  options,
  className,
  id,
  variant,
  isLoading,
  isSelected,
  isPressed,
  isExpanded,
  isInvalid,
  isDisabled,
  isHovered,
  isActive,
  isFocused,
  isVisited,
  ...rest
}: SelectProps) {
  const fallbackId = useId();
  const selectId = id ?? fallbackId;
  const { stateClassName, dataAttributes, ariaAttributes } = getStateAttributes({
    isLoading,
    isSelected,
    isPressed,
    isExpanded,
    isInvalid,
    isDisabled,
    isHovered,
    isActive,
    isFocused,
    isVisited,
  });
  const selectClasses = [
    "ui-select",
    "ui-control",
    variant ? `ui-select--${variant}` : "",
    stateClassName,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="ui-select-field">
      {label ? (
        <label className="ui-select-label" htmlFor={selectId}>
          {label}
        </label>
      ) : null}
      <select
        id={selectId}
        className={selectClasses}
        {...ariaAttributes}
        {...dataAttributes}
        {...rest}
        disabled={isDisabled || rest.disabled}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {helperText ? <span className="ui-select-helper">{helperText}</span> : null}
    </div>
  );
}
