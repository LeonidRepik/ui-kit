import type { ComponentPropsWithoutRef } from "react";

import "./Box.css";

export type BoxProps = ComponentPropsWithoutRef<"div"> & {
  padding?: "sm" | "md" | "lg";
  surface?: boolean;
};

export function Box({ padding = "md", surface, className, ...rest }: BoxProps) {
  const classes = [
    "ui-box",
    `ui-box--pad-${padding}`,
    surface ? "ui-box--surface" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} {...rest} />;
}
