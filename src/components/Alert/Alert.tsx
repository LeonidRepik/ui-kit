import type { ComponentPropsWithoutRef } from "react";

import "./Alert.css";

export type AlertProps = ComponentPropsWithoutRef<"div"> & {
  tone?: "info" | "success" | "warning" | "danger";
  title?: string;
};

export function Alert({ tone = "info", title, className, children, ...rest }: AlertProps) {
  const classes = ["ui-alert", `ui-alert--${tone}`, className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div role="status" className={classes} {...rest}>
      {title ? <strong className="ui-alert__title">{title}</strong> : null}
      {children ? <div className="ui-alert__content">{children}</div> : null}
    </div>
  );
}
