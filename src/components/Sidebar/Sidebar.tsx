import type { ComponentPropsWithoutRef, MouseEvent, MouseEventHandler } from "react";

import "./Sidebar.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type SidebarItem = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: UIVariant;
  state?: UIStateProps;
};

export type SidebarProps = ComponentPropsWithoutRef<"aside"> & {
  title?: string;
  items?: SidebarItem[];
};

export function Sidebar({ title, items, className, children, ...rest }: SidebarProps) {
  const classes = ["ui-sidebar", className ?? ""].filter(Boolean).join(" ");

  return (
    <aside className={classes} {...rest}>
      {title ? <h3 className="ui-sidebar__title">{title}</h3> : null}
      {items ? (
        <nav className="ui-sidebar__nav">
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
              "ui-sidebar__link",
              "ui-control",
              item.variant ? `ui-sidebar__link--${item.variant}` : "",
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
      ) : (
        children
      )}
    </aside>
  );
}
