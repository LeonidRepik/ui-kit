import type { ComponentPropsWithoutRef } from "react";

import "./Tabs.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type TabItem = {
  id: string;
  label: string;
  variant?: UIVariant;
  state?: UIStateProps;
};

export type TabsProps = ComponentPropsWithoutRef<"div"> & {
  tabs: TabItem[];
  activeId?: string;
  onTabChange?: (id: string) => void;
};

export function Tabs({ tabs, activeId, onTabChange, className, ...rest }: TabsProps) {
  const classes = ["ui-tabs", className ?? ""].filter(Boolean).join(" ");
  const current = activeId ?? tabs[0]?.id;

  return (
    <div className={classes} {...rest}>
      <div role="tablist" className="ui-tabs__list">
        {tabs.map((tab) => {
          const isActive = tab.id === current;
          const state = tab.state ? getStateAttributes(tab.state) : null;
          const classes = [
            "ui-tabs__tab",
            "ui-control",
            isActive ? "ui-tabs__tab--active" : "",
            tab.variant ? `ui-tabs__tab--${tab.variant}` : "",
            state?.stateClassName ?? "",
          ]
            .filter(Boolean)
            .join(" ");

          const isUnavailable = Boolean(tab.state?.isDisabled || tab.state?.isLoading);
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={classes}
              onClick={() => onTabChange?.(tab.id)}
              {...(state?.ariaAttributes ?? {})}
              {...(state?.dataAttributes ?? {})}
              disabled={isUnavailable}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
