import type { ComponentPropsWithoutRef } from "react";

import { Input } from "../Input/Input";

export type TextInputProps = ComponentPropsWithoutRef<typeof Input>;

export function TextInput(props: TextInputProps) {
  return <Input type="text" {...props} />;
}
