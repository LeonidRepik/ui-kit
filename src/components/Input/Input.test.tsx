import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Input } from "./Input";

describe("Input", () => {
  it("associates label with input", () => {
    render(<Input label="Email" placeholder="you@example.com" />);

    const input = screen.getByLabelText("Email");
    expect(input).toBeInTheDocument();
  });

  it("renders helper text", () => {
    render(<Input helperText="Helper text" />);

    expect(screen.getByText("Helper text")).toBeInTheDocument();
  });
});
