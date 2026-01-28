import type { ComponentPropsWithoutRef, CSSProperties } from "react";

import "./Grid.css";

export type GridProps = ComponentPropsWithoutRef<"div"> & {
  columns?: number;
  gap?: "sm" | "md" | "lg";
};

export function Grid({ columns = 3, gap = "md", className, ...rest }: GridProps) {
  const classes = ["ui-grid", `ui-grid--gap-${gap}`, className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      style={{ ...rest.style, "--grid-cols": columns } as CSSProperties}
      {...rest}
    />
  );
}
