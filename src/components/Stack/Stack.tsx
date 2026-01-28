import type { ComponentPropsWithoutRef } from "react";

import "./Stack.css";

export type StackProps = ComponentPropsWithoutRef<"div"> & {
  direction?: "horizontal" | "vertical";
  gap?: "sm" | "md" | "lg";
  align?: "start" | "center" | "end" | "stretch";
};

export function Stack({
  direction = "vertical",
  gap = "md",
  align = "stretch",
  className,
  ...rest
}: StackProps) {
  const classes = [
    "ui-stack",
    `ui-stack--${direction}`,
    `ui-stack--gap-${gap}`,
    `ui-stack--align-${align}`,
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} {...rest} />;
}

export function HStack(props: StackProps) {
  return <Stack {...props} direction="horizontal" />;
}

export function VStack(props: StackProps) {
  return <Stack {...props} direction="vertical" />;
}
