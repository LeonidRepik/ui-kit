import type { Meta, StoryObj } from "@storybook/react";

import { Blockquote } from "./Blockquote";

const meta = {
  title: "Typography/Blockquote",
  component: Blockquote,
  tags: ["autodocs"],
  args: {
    children: "Design is not just what it looks like and feels like.",
  },
} satisfies Meta<typeof Blockquote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
