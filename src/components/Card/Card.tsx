import type { ComponentPropsWithoutRef } from "react";

import "./Card.css";

export type CardProps = ComponentPropsWithoutRef<"div"> & {
  title?: string;
  description?: string;
};

export function Card({ title, description, className, children, ...rest }: CardProps) {
  const classes = ["ui-card", className ?? ""].filter(Boolean).join(" ");

  return (
    <div className={classes} {...rest}>
      {title ? <h3 className="ui-card__title">{title}</h3> : null}
      {description ? <p className="ui-card__description">{description}</p> : null}
      <div className="ui-card__content">{children}</div>
    </div>
  );
}
