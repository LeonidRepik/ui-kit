import type { ComponentPropsWithoutRef } from "react";

import "./List.css";

export type ListProps = ComponentPropsWithoutRef<"ul"> & {
  ordered?: boolean;
  items?: string[];
};

export function List({ ordered, items, className, children, ...rest }: ListProps) {
  const Tag = ordered ? "ol" : "ul";
  const classes = ["ui-list", ordered ? "ui-list--ordered" : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag className={classes} {...rest}>
      {items ? items.map((item) => <li key={item}>{item}</li>) : children}
    </Tag>
  );
}
