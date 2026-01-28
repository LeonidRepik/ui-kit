import type { ComponentPropsWithoutRef } from "react";

import "./Header.css";

export type HeaderProps = ComponentPropsWithoutRef<"header"> & {
  title?: string;
  subtitle?: string;
};

export function Header({ title, subtitle, className, children, ...rest }: HeaderProps) {
  return (
    <header className={`ui-header ${className ?? ""}`.trim()} {...rest}>
      {(title || subtitle) && (
        <div className="ui-header__titles">
          {title ? <h1 className="ui-header__title">{title}</h1> : null}
          {subtitle ? <p className="ui-header__subtitle">{subtitle}</p> : null}
        </div>
      )}
      {children ? <div className="ui-header__content">{children}</div> : null}
    </header>
  );
}
