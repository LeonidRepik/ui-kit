import type { ComponentPropsWithoutRef } from "react";

import "./Pagination.css";
import { getStateAttributes, type UIStateProps, type UIVariant } from "../../utils/state";

export type PaginationProps = ComponentPropsWithoutRef<"nav"> & {
  page: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  variant?: UIVariant;
  state?: UIStateProps;
};

export function Pagination({
  page,
  totalPages,
  onPageChange,
  className,
  variant,
  state,
  ...rest
}: PaginationProps) {
  const classes = ["ui-pagination", className ?? ""].filter(Boolean).join(" ");
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  const baseState = state ? getStateAttributes(state) : null;
  const isUnavailable = Boolean(state?.isDisabled || state?.isLoading);

  return (
    <nav className={classes} aria-label="Pagination" {...rest}>
      <button
        type="button"
        className={[
          "ui-pagination__button",
          "ui-control",
          variant ? `ui-pagination__button--${variant}` : "",
          baseState?.stateClassName ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
        disabled={page <= 1 || isUnavailable}
        onClick={() => onPageChange?.(page - 1)}
        {...(baseState?.ariaAttributes ?? {})}
        {...(baseState?.dataAttributes ?? {})}
      >
        Prev
      </button>
      {pages.map((num) => (
        <button
          key={num}
          type="button"
          className={[
            "ui-pagination__button",
            "ui-control",
            variant ? `ui-pagination__button--${variant}` : "",
            num === page ? "ui-pagination__button--active" : "",
            baseState?.stateClassName ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
          onClick={() => {
            if (!isUnavailable) {
              onPageChange?.(num);
            }
          }}
          {...(baseState?.ariaAttributes ?? {})}
          {...(baseState?.dataAttributes ?? {})}
        >
          {num}
        </button>
      ))}
      <button
        type="button"
        className={[
          "ui-pagination__button",
          "ui-control",
          variant ? `ui-pagination__button--${variant}` : "",
          baseState?.stateClassName ?? "",
        ]
          .filter(Boolean)
          .join(" ")}
        disabled={page >= totalPages || isUnavailable}
        onClick={() => onPageChange?.(page + 1)}
        {...(baseState?.ariaAttributes ?? {})}
        {...(baseState?.dataAttributes ?? {})}
      >
        Next
      </button>
    </nav>
  );
}
