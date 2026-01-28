export type UIStateProps = {
  isLoading?: boolean;
  isSelected?: boolean;
  isPressed?: boolean;
  isExpanded?: boolean;
  isInvalid?: boolean;
  isDisabled?: boolean;
  isFocused?: boolean;
  isHovered?: boolean;
  isActive?: boolean;
  isVisited?: boolean;
};

export type UIVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "success"
  | "warning"
  | "danger"
  | "outline"
  | "ghost";

export function getStateAttributes(state: UIStateProps) {
  const stateClassName = [
    state.isHovered ? "is-hovered" : "",
    state.isActive ? "is-active" : "",
    state.isFocused ? "is-focused" : "",
    state.isVisited ? "is-visited" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return {
    stateClassName,
    dataAttributes: {
      "data-loading": state.isLoading || undefined,
      "data-selected": state.isSelected || undefined,
      "data-pressed": state.isPressed || undefined,
      "data-expanded": state.isExpanded || undefined,
      "data-invalid": state.isInvalid || undefined,
    },
    ariaAttributes: {
      "aria-busy": state.isLoading || undefined,
      "aria-selected": state.isSelected || undefined,
      "aria-pressed": state.isPressed || undefined,
      "aria-expanded": state.isExpanded || undefined,
      "aria-invalid": state.isInvalid || undefined,
      "aria-disabled": state.isDisabled || undefined,
    },
  };
}
