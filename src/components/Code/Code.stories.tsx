import type { Meta, StoryObj } from "@storybook/react";

import { Code } from "./Code";

const meta = {
  title: "Typography/Code",
  component: Code,
  tags: ["autodocs"],
  args: {
    children: "npm run build",
  },
} satisfies Meta<typeof Code>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {};
