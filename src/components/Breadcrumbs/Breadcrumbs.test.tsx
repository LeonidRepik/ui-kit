import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Breadcrumbs } from "./Breadcrumbs";

describe("Breadcrumbs", () => {
  it("renders items and separators", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Home", href: "#" },
          { label: "Library", href: "#" },
          { label: "Data" },
        ]}
      />
    );

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Library")).toBeInTheDocument();
    expect(screen.getByText("Data")).toBeInTheDocument();
    expect(screen.getAllByText("/")).toHaveLength(2);
  });
});
