import type { ComponentPropsWithoutRef } from "react";

import "./ButtonGroup.css";

export type ButtonGroupProps = ComponentPropsWithoutRef<"div">;

export function ButtonGroup({ className, ...rest }: ButtonGroupProps) {
  const classes = ["ui-button-group", className ?? ""].filter(Boolean).join(" ");

  return <div role="group" className={classes} {...rest} />;
}
