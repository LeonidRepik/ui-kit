import type { Meta, StoryObj } from "@storybook/react";

import { Flex } from "./Flex";

const meta = {
  title: "Layout/Flex",
  component: Flex,
  tags: ["autodocs"],
  args: {
    children: ["One", "Two", "Three"].map((label) => (
      <div
        key={label}
        style={{
          padding: "8px 12px",
          borderRadius: "6px",
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
        }}
      >
        {label}
      </div>
    )),
  },
} satisfies Meta<typeof Flex>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    gap: "md",
  },
};
