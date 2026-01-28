import type { ComponentPropsWithoutRef } from "react";

import "./Image.css";

export type ImageProps = ComponentPropsWithoutRef<"img"> & {
  rounded?: boolean;
};

export function Image({ rounded, className, ...rest }: ImageProps) {
  const classes = ["ui-image", rounded ? "ui-image--rounded" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <img className={classes} {...rest} />;
}
