import type { ComponentPropsWithoutRef } from "react";

import "./Spinner.css";

export type SpinnerProps = ComponentPropsWithoutRef<"span"> & {
  size?: "sm" | "md" | "lg";
};

export function Spinner({ size = "md", className, ...rest }: SpinnerProps) {
  const classes = ["ui-spinner", `ui-spinner--${size}`, className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <span className={classes} aria-busy="true" {...rest} />;
}
