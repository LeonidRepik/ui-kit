import type { Meta, StoryObj } from "@storybook/react";

import { Article } from "./Article";

const meta = {
  title: "Components/Article",
  component: Article,
  tags: ["autodocs"],
  args: {
    title: "Shipping new patterns",
    meta: "Product • 4 min read",
    children: "Here's a quick update on the latest component improvements.",
  },
} satisfies Meta<typeof Article>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
