import type { ComponentPropsWithoutRef } from "react";

import "./Paragraph.css";

export type ParagraphProps = ComponentPropsWithoutRef<"p"> & {
  lead?: boolean;
};

export function Paragraph({ lead, className, ...rest }: ParagraphProps) {
  const classes = ["ui-paragraph", lead ? "ui-paragraph--lead" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return <p className={classes} {...rest} />;
}
