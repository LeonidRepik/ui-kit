import type { ComponentPropsWithoutRef } from "react";
import { useId } from "react";

import "./Checkbox.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type CheckboxProps = ComponentPropsWithoutRef<"input"> &
  UIStateProps & {
    label?: string;
    variant?: UIVariant;
  };

export function Checkbox({
  label,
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
}: CheckboxProps) {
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
  const classes = [
    "ui-checkbox",
    "ui-control",
    variant ? `ui-checkbox--${variant}` : "",
    stateClassName,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classes} {...ariaAttributes} {...dataAttributes}>
      <input
        id={inputId}
        type="checkbox"
        className="ui-checkbox__input"
        {...rest}
        disabled={isDisabled || rest.disabled}
      />
      <span className="ui-checkbox__box" aria-hidden="true" />
      {label ? <span className="ui-checkbox__label">{label}</span> : null}
    </label>
  );
}
