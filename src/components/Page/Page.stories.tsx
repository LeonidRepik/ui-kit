import type { Meta, StoryObj } from "@storybook/react";

import { Container } from "../Container/Container";
import { Page } from "./Page";

const meta = {
  title: "Layout/Page",
  component: Page,
  tags: ["autodocs"],
  args: {
    children: (
      <Container>
        <div style={{ padding: "24px 0" }}>Page content</div>
      </Container>
    ),
  },
} satisfies Meta<typeof Page>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
