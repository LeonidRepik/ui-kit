import type { ComponentPropsWithoutRef } from "react";
import { useId } from "react";

import "./Input.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type InputProps = ComponentPropsWithoutRef<"input"> &
  UIStateProps & {
    label?: string;
    helperText?: string;
    variant?: UIVariant;
  };

export function Input({
  label,
  helperText,
  id,
  className,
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
}: InputProps) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;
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
  const inputClasses = [
    "ui-input",
    "ui-control",
    variant ? `ui-input--${variant}` : "",
    stateClassName,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="ui-input-field">
      {label ? (
        <label className="ui-input-label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        className={inputClasses}
        {...ariaAttributes}
        {...dataAttributes}
        {...rest}
        disabled={isDisabled || rest.disabled}
      />
      {helperText ? <span className="ui-input-helper">{helperText}</span> : null}
    </div>
  );
}
