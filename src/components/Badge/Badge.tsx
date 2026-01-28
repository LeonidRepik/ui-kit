import type { ComponentPropsWithoutRef } from "react";

import "./Badge.css";

export type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  tone?: "neutral" | "success" | "warning" | "danger";
};

export function Badge({ tone = "neutral", className, ...rest }: BadgeProps) {
  const classes = ["ui-badge", `ui-badge--${tone}`, className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <span className={classes} {...rest} />;
}
