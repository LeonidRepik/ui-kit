import type { Meta, StoryObj } from "@storybook/react";

import { Grid } from "./Grid";

const meta = {
  title: "Layout/Grid",
  component: Grid,
  tags: ["autodocs"],
  args: {
    columns: 3,
    children: Array.from({ length: 6 }, (_, i) => (
      <div
        key={i}
        style={{
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          padding: "12px",
          borderRadius: "8px",
        }}
      >
        Item {i + 1}
      </div>
    )),
  },
} satisfies Meta<typeof Grid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
