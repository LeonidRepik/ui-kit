import type { ComponentPropsWithoutRef } from "react";

import "./Flex.css";

export type FlexProps = ComponentPropsWithoutRef<"div"> & {
  direction?: "row" | "column";
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around";
  gap?: "sm" | "md" | "lg";
  wrap?: boolean;
};

export function Flex({
  direction = "row",
  align = "center",
  justify = "start",
  gap = "md",
  wrap,
  className,
  ...rest
}: FlexProps) {
  const classes = [
    "ui-flex",
    `ui-flex--${direction}`,
    `ui-flex--align-${align}`,
    `ui-flex--justify-${justify}`,
    `ui-flex--gap-${gap}`,
    wrap ? "ui-flex--wrap" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} {...rest} />;
}
