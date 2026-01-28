import type { ComponentPropsWithoutRef } from "react";

import "./Heading.css";

export type HeadingProps = ComponentPropsWithoutRef<"h1"> & {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
};

export function Heading({ level = 2, className, ...rest }: HeadingProps) {
  const Tag = `h${level}` as const;
  const classes = ["ui-heading", `ui-heading--h${level}`, className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <Tag className={classes} {...rest} />;
}
