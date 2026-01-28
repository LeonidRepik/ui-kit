import type { ComponentPropsWithoutRef } from "react";

import "./Blockquote.css";

export type BlockquoteProps = ComponentPropsWithoutRef<"blockquote">;

export function Blockquote(props: BlockquoteProps) {
  return <blockquote className={`ui-blockquote ${props.className ?? ""}`.trim()} {...props} />;
}
