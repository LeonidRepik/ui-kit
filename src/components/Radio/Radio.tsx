import type { ComponentPropsWithoutRef } from "react";
import { useId } from "react";

import "./Radio.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type RadioProps = ComponentPropsWithoutRef<"input"> &
  UIStateProps & {
    label?: string;
    variant?: UIVariant;
  };

export function Radio({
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
}: RadioProps) {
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
    "ui-radio",
    "ui-control",
    variant ? `ui-radio--${variant}` : "",
    stateClassName,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={classes} {...ariaAttributes} {...dataAttributes}>
      <input
        id={inputId}
        type="radio"
        className="ui-radio__input"
        {...rest}
        disabled={isDisabled || rest.disabled}
      />
      <span className="ui-radio__dot" aria-hidden="true" />
      {label ? <span className="ui-radio__label">{label}</span> : null}
    </label>
  );
}
