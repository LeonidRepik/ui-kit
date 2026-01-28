import type { ComponentPropsWithoutRef } from "react";

import "./Title.css";

type TitleElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

export type TitleProps = ComponentPropsWithoutRef<"h1"> & {
  as?: TitleElement;
};

export function Title({ as, className, ...rest }: TitleProps) {
  const Tag = as ?? "h2";

  return <Tag className={`ui-title ui-title--${Tag} ${className ?? ""}`.trim()} {...rest} />;
}
