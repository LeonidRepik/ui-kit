import type { Meta, StoryObj } from "@storybook/react";

import { Navigation } from "./Navigation";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  args: {
    items: [
      { label: "Overview", href: "#" },
      { label: "Components", href: "#" },
      { label: "Tokens", href: "#" },
    ],
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
