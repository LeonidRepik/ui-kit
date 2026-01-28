import type { Meta, StoryObj } from "@storybook/react";

import { Alert } from "./Alert";

const meta = {
  title: "Feedback/Alert",
  component: Alert,
  tags: ["autodocs"],
  args: {
    title: "Heads up",
    children: "This is an alert message.",
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Success: Story = {
  args: { tone: "success", title: "Success" },
};

export const Warning: Story = {
  args: { tone: "warning", title: "Warning" },
};

export const Danger: Story = {
  args: { tone: "danger", title: "Error" },
};
