import type { Meta, StoryObj } from "@storybook/react";

import { Radio } from "./Radio";

const meta = {
  title: "Forms/Radio",
  component: Radio,
  tags: ["autodocs"],
  args: {
    label: "Option A",
    name: "radio-demo",
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
