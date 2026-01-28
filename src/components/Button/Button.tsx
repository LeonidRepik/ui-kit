import type { ComponentPropsWithoutRef } from "react";

import "./Button.css";

type ButtonBaseProps = {
  variant?: "primary" | "secondary";
};

type ButtonProps = ComponentPropsWithoutRef<"button"> &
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

  if (isAnchorProps(props)) {
    return (
      <a {...props} className={className}>
        {props.children}
      </a>
    );
  }

  const { type = "button", ...rest } = props;

  return (
    <button {...rest} type={type} className={className}>
      {props.children}
    </button>
  );
}
