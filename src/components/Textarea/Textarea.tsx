import type { ComponentPropsWithoutRef } from "react";
import { useId } from "react";

import "./Textarea.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type TextareaProps = ComponentPropsWithoutRef<"textarea"> &
  UIStateProps & {
    label?: string;
    helperText?: string;
    variant?: UIVariant;
  };

export function Textarea({
  label,
  helperText,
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
}: TextareaProps) {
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
  const textareaClasses = [
    "ui-textarea",
    "ui-control",
    variant ? `ui-textarea--${variant}` : "",
    stateClassName,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="ui-textarea-field">
      {label ? (
        <label className="ui-textarea-label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <textarea
        id={inputId}
        className={textareaClasses}
        {...ariaAttributes}
        {...dataAttributes}
        {...rest}
        disabled={isDisabled || rest.disabled}
      />
      {helperText ? <span className="ui-textarea-helper">{helperText}</span> : null}
    </div>
  );
}
