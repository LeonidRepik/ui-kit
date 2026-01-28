import type { ComponentPropsWithoutRef, MouseEvent, MouseEventHandler } from "react";

import "./Navigation.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type NavigationItem = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: UIVariant;
  state?: UIStateProps;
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
              {(() => {
                const state = item.state ? getStateAttributes(item.state) : null;
                const classes = [
                  "ui-navigation__link",
                  "ui-control",
                  item.variant ? `ui-navigation__link--${item.variant}` : "",
                  state?.stateClassName ?? "",
                ]
                  .filter(Boolean)
                  .join(" ");

                const isUnavailable = Boolean(item.state?.isDisabled || item.state?.isLoading);
                const handleClick = (event: MouseEvent<HTMLElement>) => {
                  if (isUnavailable) {
                    event.preventDefault();
                    return;
                  }
                  item.onClick?.();
                };

                return item.href ? (
                  <a
                    href={item.href}
                    onClick={handleClick as MouseEventHandler<HTMLAnchorElement>}
                    className={classes}
                    {...(state?.ariaAttributes ?? {})}
                    {...(state?.dataAttributes ?? {})}
                    tabIndex={isUnavailable ? -1 : undefined}
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    className={classes}
                    onClick={handleClick as MouseEventHandler<HTMLButtonElement>}
                    type="button"
                    {...(state?.ariaAttributes ?? {})}
                    {...(state?.dataAttributes ?? {})}
                    disabled={isUnavailable}
                  >
                    {item.label}
                  </button>
                );
              })()}
            </li>
          ))}
        </ul>
      ) : (
        children
      )}
    </nav>
  );
}
