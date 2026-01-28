import type { ComponentPropsWithoutRef } from "react";

import "./Blog.css";

export type BlogProps = ComponentPropsWithoutRef<"section"> & {
  title?: string;
  subtitle?: string;
};

export function Blog({ title, subtitle, className, children, ...rest }: BlogProps) {
  return (
    <section className={`ui-blog ${className ?? ""}`.trim()} {...rest}>
      {(title || subtitle) && (
        <header className="ui-blog__header">
          {title ? <h2 className="ui-blog__title">{title}</h2> : null}
          {subtitle ? <p className="ui-blog__subtitle">{subtitle}</p> : null}
        </header>
      )}
      <div className="ui-blog__content">{children}</div>
    </section>
  );
}
