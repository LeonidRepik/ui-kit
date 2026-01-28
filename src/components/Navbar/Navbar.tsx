import type { ComponentPropsWithoutRef, MouseEvent, MouseEventHandler, ReactNode } from "react";

import "./Navbar.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type NavbarItem = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: UIVariant;
  state?: UIStateProps;
};

export type NavbarProps = ComponentPropsWithoutRef<"header"> & {
  brand?: ReactNode;
  items?: NavbarItem[];
  actions?: ReactNode;
};

export function Navbar({ brand, items, actions, className, ...rest }: NavbarProps) {
  const classes = ["ui-navbar", className ?? ""].filter(Boolean).join(" ");

  return (
    <header className={classes} {...rest}>
      <div className="ui-navbar__brand">{brand}</div>
      {items ? (
        <nav className="ui-navbar__nav">
          {items.map((item) => {
            const state = item.state ? getStateAttributes(item.state) : null;
            const isUnavailable = Boolean(item.state?.isDisabled || item.state?.isLoading);
            const handleClick = (event: MouseEvent<HTMLElement>) => {
              if (isUnavailable) {
                event.preventDefault();
                return;
              }
              item.onClick?.();
            };
            const classes = [
              "ui-navbar__link",
              "ui-control",
              item.variant ? `ui-navbar__link--${item.variant}` : "",
              state?.stateClassName ?? "",
            ]
              .filter(Boolean)
              .join(" ");

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                className={classes}
                onClick={handleClick as MouseEventHandler<HTMLAnchorElement>}
                {...(state?.ariaAttributes ?? {})}
                {...(state?.dataAttributes ?? {})}
                tabIndex={isUnavailable ? -1 : undefined}
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                className={classes}
                onClick={handleClick as MouseEventHandler<HTMLButtonElement>}
                {...(state?.ariaAttributes ?? {})}
                {...(state?.dataAttributes ?? {})}
                disabled={isUnavailable}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      ) : null}
      {actions ? <div className="ui-navbar__actions">{actions}</div> : null}
    </header>
  );
}
