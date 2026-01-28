import type { ComponentPropsWithoutRef, MouseEvent, MouseEventHandler } from "react";

import "./Breadcrumbs.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type BreadcrumbItem = {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: UIVariant;
  state?: UIStateProps;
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
          const state = item.state ? getStateAttributes(item.state) : null;
          const isUnavailable = Boolean(item.state?.isDisabled || item.state?.isLoading);
          const handleClick = (event: MouseEvent<HTMLElement>) => {
            if (isUnavailable) {
              event.preventDefault();
              return;
            }
            item.onClick?.();
          };
          return (
            <li key={`${item.label}-${index}`} className="ui-breadcrumbs__item">
              {item.href ? (
                <a
                  href={item.href}
                  onClick={handleClick as MouseEventHandler<HTMLAnchorElement>}
                  className={[
                    "ui-breadcrumbs__link",
                    "ui-control",
                    item.variant ? `ui-breadcrumbs__link--${item.variant}` : "",
                    state?.stateClassName ?? "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  {...(state?.ariaAttributes ?? {})}
                  {...(state?.dataAttributes ?? {})}
                  tabIndex={isUnavailable ? -1 : undefined}
                >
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
