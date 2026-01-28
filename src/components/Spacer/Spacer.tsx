import type { ComponentPropsWithoutRef } from "react";

import "./Spacer.css";

export type SpacerProps = ComponentPropsWithoutRef<"div"> & {
  size?: "sm" | "md" | "lg";
  axis?: "horizontal" | "vertical";
};

export function Spacer({ size = "md", axis = "vertical", className, ...rest }: SpacerProps) {
  const classes = [
    "ui-spacer",
    `ui-spacer--${axis}`,
    `ui-spacer--${size}`,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} aria-hidden="true" {...rest} />;
}
