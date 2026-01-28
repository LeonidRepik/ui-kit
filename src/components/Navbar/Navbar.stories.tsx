import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "../Button/Button";
import { Navbar } from "./Navbar";

const meta = {
  title: "Navigation/Navbar",
  component: Navbar,
  tags: ["autodocs"],
  args: {
    brand: "UI Kit",
    items: [
      { label: "Home", href: "#" },
      { label: "Docs", href: "#" },
      { label: "Pricing", href: "#" },
    ],
    actions: <Button variant="secondary">Sign in</Button>,
  },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
