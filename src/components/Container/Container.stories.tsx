import type { Meta, StoryObj } from "@storybook/react";

import { Container } from "./Container";

const meta = {
  title: "Layout/Container",
  component: Container,
  tags: ["autodocs"],
  args: {
    children: "Container content",
  },
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Fluid: Story = {
  args: {
    fluid: true,
  },
};
