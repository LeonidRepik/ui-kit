import type { Meta, StoryObj } from "@storybook/react";

import { Title } from "./Title";

const meta = {
  title: "Components/Title",
  component: Title,
  tags: ["autodocs"],
  args: {
    children: "Section title",
    as: "h2",
  },
} satisfies Meta<typeof Title>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const H1: Story = {
  args: {
    as: "h1",
    children: "Page title",
  },
};
