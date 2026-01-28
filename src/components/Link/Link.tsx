import type { ComponentPropsWithoutRef, MouseEventHandler } from "react";

import "./Link.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type LinkProps = ComponentPropsWithoutRef<"a"> &
  UIStateProps & {
    underline?: boolean;
    variant?: UIVariant;
  };

export function Link({
  underline,
  variant,
  className,
  onClick,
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
}: LinkProps) {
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
    "ui-link",
    "ui-control",
    underline ? "ui-link--underline" : "",
    variant ? `ui-link--${variant}` : "",
    stateClassName,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (isDisabled || isLoading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <a
      className={classes}
      {...ariaAttributes}
      {...dataAttributes}
      {...rest}
      onClick={handleClick}
      tabIndex={isDisabled || isLoading ? -1 : rest.tabIndex}
    />
  );
}
