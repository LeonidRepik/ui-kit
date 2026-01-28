import type { ComponentPropsWithoutRef } from "react";

import "./Page.css";

export type PageProps = ComponentPropsWithoutRef<"main"> & {
  padded?: boolean;
};

export function Page({ padded = true, className, ...rest }: PageProps) {
  const classes = ["ui-page", padded ? "ui-page--padded" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <main className={classes} {...rest} />;
}
