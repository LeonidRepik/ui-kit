import type { Meta, StoryObj } from "@storybook/react";

import { Link } from "./Link";

const meta = {
  title: "Typography/Link",
  component: Link,
  tags: ["autodocs"],
  args: {
    href: "#",
    children: "Link text",
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
