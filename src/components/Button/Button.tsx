import type { ComponentPropsWithoutRef, MouseEventHandler } from "react";

import "./Button.css";

type ButtonBaseProps = {
  variant?:
    | "primary"
    | "secondary"
    | "success"
    | "warning"
    | "danger"
    | "outline"
    | "ghost";
  isLoading?: boolean;
  loadingText?: string;
  isSelected?: boolean;
  isPressed?: boolean;
  isExpanded?: boolean;
  isInvalid?: boolean;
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
  const variant = props.variant ?? "primary";
  const className = `ui-button ui-button--${variant} ${props.className ?? ""}`.trim();
  const isLoading = Boolean(props.isLoading);
  const isDisabled = "disabled" in props ? Boolean(props.disabled) : false;
  const isUnavailable = isLoading || isDisabled;
  const ariaProps = {
    "aria-busy": isLoading || undefined,
    "aria-selected": props.isSelected || undefined,
    "aria-pressed": props.isPressed || undefined,
    "aria-expanded": props.isExpanded || undefined,
    "aria-invalid": props.isInvalid || undefined,
    "aria-disabled": isUnavailable || undefined,
  };
  const dataProps = {
    "data-loading": isLoading || undefined,
    "data-selected": props.isSelected || undefined,
    "data-pressed": props.isPressed || undefined,
    "data-expanded": props.isExpanded || undefined,
    "data-invalid": props.isInvalid || undefined,
  };

  if (isAnchorProps(props)) {
    const { onClick, children, loadingText, ...rest } = props;
    const handleClick: MouseEventHandler<HTMLAnchorElement> = (event) => {
      if (isUnavailable) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    return (
      <a
        {...rest}
        {...ariaProps}
        {...dataProps}
        className={className}
        onClick={handleClick}
        tabIndex={isUnavailable ? -1 : rest.tabIndex}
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

  const { type = "button", onClick, children, loadingText, ...rest } = props;
  const handleClick: MouseEventHandler<HTMLButtonElement> = (event) => {
    if (isUnavailable) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  return (
    <button
      {...rest}
      {...ariaProps}
      {...dataProps}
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
