import type { ComponentPropsWithoutRef } from "react";

import "./Code.css";

export type CodeProps = ComponentPropsWithoutRef<"code"> & {
  inline?: boolean;
};

export function Code({ inline = true, className, ...rest }: CodeProps) {
  const classes = ["ui-code", inline ? "ui-code--inline" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <code className={classes} {...rest} />;
}
