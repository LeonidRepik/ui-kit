import type { ComponentPropsWithoutRef } from "react";
import { useId } from "react";

import "./Switch.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type SwitchProps = ComponentPropsWithoutRef<"input"> &
  UIStateProps & {
    label?: string;
    variant?: UIVariant;
  };

export function Switch({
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
}: SwitchProps) {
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
    "ui-switch",
    "ui-control",
    variant ? `ui-switch--${variant}` : "",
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
        className="ui-switch__input"
        {...rest}
        disabled={isDisabled || rest.disabled}
      />
      <span className="ui-switch__track" aria-hidden="true" />
      {label ? <span className="ui-switch__label">{label}</span> : null}
    </label>
  );
}
