import type { Meta, StoryObj } from "@storybook/react";

import { Article } from "../Article/Article";
import { Blog } from "./Blog";

const meta = {
  title: "Components/Blog",
  component: Blog,
  tags: ["autodocs"],
  args: {
    title: "Latest stories",
    subtitle: "Fresh news from the team",
  },
} satisfies Meta<typeof Blog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Blog {...args}>
      <Article title="Designing a new UI kit" meta="5 min read">
        Learn how we build accessible and consistent components.
      </Article>
      <Article title="Tokens that scale" meta="3 min read">
        Why design tokens unlock faster iteration for teams.
      </Article>
    </Blog>
  ),
};
