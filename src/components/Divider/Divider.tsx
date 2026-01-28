import type { ComponentPropsWithoutRef } from "react";

import "./Divider.css";

export type DividerProps = ComponentPropsWithoutRef<"hr"> & {
  orientation?: "horizontal" | "vertical";
};

export function Divider({ orientation = "horizontal", className, ...rest }: DividerProps) {
  const classes = ["ui-divider", `ui-divider--${orientation}`, className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <hr className={classes} {...rest} />;
}
