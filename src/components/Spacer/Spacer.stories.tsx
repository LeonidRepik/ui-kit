import type { Meta, StoryObj } from "@storybook/react";

import { Spacer } from "./Spacer";

const meta = {
  title: "Layout/Spacer",
  component: Spacer,
  tags: ["autodocs"],
} satisfies Meta<typeof Spacer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Vertical: Story = {
  args: {
    size: "lg",
  },
};
