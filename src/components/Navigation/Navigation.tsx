import type { ComponentPropsWithoutRef } from "react";

import "./Navigation.css";

export type NavigationItem = {
  label: string;
  href?: string;
  onClick?: () => void;
};

export type NavigationProps = ComponentPropsWithoutRef<"nav"> & {
  items?: NavigationItem[];
};

export function Navigation({ items, className, children, ...rest }: NavigationProps) {
  return (
    <nav className={`ui-navigation ${className ?? ""}`.trim()} {...rest}>
      {items ? (
        <ul className="ui-navigation__list">
          {items.map((item) => (
            <li key={item.label} className="ui-navigation__item">
              {item.href ? (
                <a href={item.href} onClick={item.onClick} className="ui-navigation__link">
                  {item.label}
                </a>
              ) : (
                <button className="ui-navigation__link" onClick={item.onClick} type="button">
                  {item.label}
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        children
      )}
    </nav>
  );
}
