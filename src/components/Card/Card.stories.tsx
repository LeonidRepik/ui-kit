import type { Meta, StoryObj } from "@storybook/react";

import { Card } from "./Card";

const meta = {
  title: "Data/Card",
  component: Card,
  tags: ["autodocs"],
  args: {
    title: "Card title",
    description: "Short description",
    children: "Card body content goes here.",
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
