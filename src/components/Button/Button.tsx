import type { ComponentPropsWithoutRef, MouseEventHandler } from "react";

import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

import "./Button.css";

type ButtonBaseProps = UIStateProps & {
  variant?: UIVariant;
  loadingText?: string;
};

export type ButtonProps = ComponentPropsWithoutRef<"button"> &
  ButtonBaseProps & {
    href?: never;
  };

type AnchorProps = ComponentPropsWithoutRef<"a"> &
  ButtonBaseProps & {
    href: string;
  };

function isAnchorProps(props: ButtonProps | AnchorProps): props is AnchorProps {
  return "href" in props;
}

export function Button(props: ButtonProps | AnchorProps) {
  const {
    variant = "primary",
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
    loadingText,
    ...rest
  } = props;
  const disabledProp = "disabled" in props ? Boolean(props.disabled) : false;
  const isUnavailable = Boolean(isLoading) || Boolean(isDisabled) || disabledProp;
  const { stateClassName, dataAttributes, ariaAttributes } = getStateAttributes({
    isLoading,
    isSelected,
    isPressed,
    isExpanded,
    isInvalid,
    isDisabled: isUnavailable,
    isHovered,
    isActive,
    isFocused,
    isVisited,
  });
  const className = [
    "ui-button",
    "ui-control",
    `ui-button--${variant}`,
    stateClassName,
    rest.className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if (isAnchorProps(props)) {
    const { onClick, children, ...anchorRest } = rest as Omit<
      AnchorProps,
      keyof UIStateProps | "variant" | "loadingText"
    >;
    const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
      if (isUnavailable) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    return (
      <a
        {...anchorRest}
        {...ariaAttributes}
        {...dataAttributes}
        className={className}
        onClick={handleClick}
        tabIndex={isUnavailable ? -1 : anchorRest.tabIndex}
      >
        {isLoading ? (
          <>
            <span className="ui-button__loader" aria-hidden="true" />
            {loadingText ?? children}
          </>
        ) : (
          children
        )}
      </a>
    );
  }

  const { type = "button", onClick, children, ...buttonRest } = rest as Omit<
    ButtonProps,
    keyof UIStateProps | "variant" | "loadingText"
  >;
  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (isUnavailable) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...buttonRest}
      {...ariaAttributes}
      {...dataAttributes}
      type={type}
      className={className}
      disabled={isUnavailable}
      onClick={handleClick}
    >
      {isLoading ? (
        <>
          <span className="ui-button__loader" aria-hidden="true" />
          {loadingText ?? children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
