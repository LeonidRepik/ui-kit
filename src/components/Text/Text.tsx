import type { ComponentPropsWithoutRef, ElementType } from "react";

import "./Text.css";

export type TextProps<T extends ElementType = "span"> = ComponentPropsWithoutRef<T> & {
  as?: T;
  tone?: "default" | "muted" | "primary";
  size?: "sm" | "md" | "lg";
};

export function Text<T extends ElementType = "span">({
  as,
  tone = "default",
  size = "md",
  className,
  ...rest
}: TextProps<T>) {
  const Tag = as ?? "span";
  const classes = [
    "ui-text",
    `ui-text--${tone}`,
    `ui-text--${size}`,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <Tag className={classes} {...rest} />;
}
