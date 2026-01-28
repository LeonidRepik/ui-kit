import type { ComponentPropsWithoutRef } from "react";

import "./Form.css";

export type FormProps = ComponentPropsWithoutRef<"form"> & {
  title?: string;
  description?: string;
};

export function Form({ title, description, className, children, ...rest }: FormProps) {
  return (
    <form className={`ui-form ${className ?? ""}`.trim()} {...rest}>
      {title ? <h2 className="ui-form__title">{title}</h2> : null}
      {description ? <p className="ui-form__description">{description}</p> : null}
      <div className="ui-form__fields">{children}</div>
    </form>
  );
}
