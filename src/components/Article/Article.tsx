import type { ComponentPropsWithoutRef } from "react";

import "./Article.css";

export type ArticleProps = ComponentPropsWithoutRef<"article"> & {
  title?: string;
  meta?: string;
};

export function Article({ title, meta, className, children, ...rest }: ArticleProps) {
  return (
    <article className={`ui-article ${className ?? ""}`.trim()} {...rest}>
      {title ? <h3 className="ui-article__title">{title}</h3> : null}
      {meta ? <span className="ui-article__meta">{meta}</span> : null}
      <div className="ui-article__content">{children}</div>
    </article>
  );
}
