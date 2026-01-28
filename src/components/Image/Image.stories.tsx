import type { Meta, StoryObj } from "@storybook/react";

import { Image } from "./Image";

const meta = {
  title: "Components/Image",
  component: Image,
  tags: ["autodocs"],
  args: {
    src: "https://picsum.photos/640/360",
    alt: "Demo image",
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Rounded: Story = {
  args: {
    rounded: true,
  },
};
