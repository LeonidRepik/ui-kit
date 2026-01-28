import type { ComponentPropsWithoutRef } from "react";

import "./IconButton.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type IconButtonProps = ComponentPropsWithoutRef<"button"> &
  UIStateProps & {
    size?: "sm" | "md" | "lg";
    variant?: UIVariant;
  };

export function IconButton({
  size = "md",
  variant,
  className,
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
}: IconButtonProps) {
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
    "ui-icon-button",
    "ui-control",
    `ui-icon-button--${size}`,
    variant ? `ui-icon-button--${variant}` : "",
    stateClassName,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={classes}
      type="button"
      {...ariaAttributes}
      {...dataAttributes}
      {...rest}
      disabled={isDisabled || rest.disabled}
    />
  );
}
