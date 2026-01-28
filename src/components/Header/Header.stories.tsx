import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "../Button/Button";
import { Header } from "./Header";

const meta = {
  title: "Components/Header",
  component: Header,
  tags: ["autodocs"],
  args: {
    title: "Dashboard",
    subtitle: "Welcome back, Alex",
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Header {...args}>
      <Button variant="secondary">Manage</Button>
    </Header>
  ),
};
