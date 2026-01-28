import type { Meta, StoryObj } from "@storybook/react";

import { List } from "./List";

const meta = {
  title: "Typography/List",
  component: List,
  tags: ["autodocs"],
  args: {
    items: ["First item", "Second item", "Third item"],
  },
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unordered: Story = {};

export const Ordered: Story = {
  args: {
    ordered: true,
  },
};
