import type { ComponentPropsWithoutRef } from "react";

import "./Breadcrumbs.css";

export type BreadcrumbItem = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type BreadcrumbsProps = ComponentPropsWithoutRef<"nav"> & {
  items: BreadcrumbItem[];
  separator?: string;
};

export function Breadcrumbs({
  items,
  separator = "/",
  className,
  ...rest
}: BreadcrumbsProps) {
  return (
    <nav className={`ui-breadcrumbs ${className ?? ""}`.trim()} {...rest}>
      <ol className="ui-breadcrumbs__list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="ui-breadcrumbs__item">
              {item.href ? (
                <a href={item.href} onClick={item.onClick} className="ui-breadcrumbs__link">
                  {item.label}
                </a>
              ) : (
                <span className="ui-breadcrumbs__label">{item.label}</span>
              )}
              {!isLast ? (
                <span className="ui-breadcrumbs__separator">{separator}</span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
