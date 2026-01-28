import type { ComponentPropsWithoutRef } from "react";
import { useId } from "react";

import "./Input.css";

export type InputProps = ComponentPropsWithoutRef<"input"> & {
  label?: string;
  helperText?: string;
};

export function Input({ label, helperText, id, className, ...rest }: InputProps) {
  const fallbackId = useId();
  const inputId = id ?? fallbackId;

  return (
    <div className="ui-input-field">
      {label ? (
        <label className="ui-input-label" htmlFor={inputId}>
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        className={`ui-input ${className ?? ""}`.trim()}
        {...rest}
      />
      {helperText ? <span className="ui-input-helper">{helperText}</span> : null}
    </div>
  );
}
