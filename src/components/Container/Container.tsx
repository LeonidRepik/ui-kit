import type { ComponentPropsWithoutRef } from "react";

import "./Container.css";

export type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  size?: "sm" | "md" | "lg" | "xl";
  fluid?: boolean;
};

export function Container({
  size = "lg",
  fluid,
  className,
  ...rest
}: ContainerProps) {
  const classes = [
    "ui-container",
    `ui-container--${size}`,
    fluid ? "ui-container--fluid" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} {...rest} />;
}
