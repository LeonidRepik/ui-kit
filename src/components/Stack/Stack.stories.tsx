import type { Meta, StoryObj } from "@storybook/react";

import { HStack, VStack } from "./Stack";

const meta = {
  title: "Layout/Stack",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  render: () => (
    <HStack gap="md">
      <div style={{ padding: "8px 12px", border: "1px solid var(--color-border)" }}>
        Left
      </div>
      <div style={{ padding: "8px 12px", border: "1px solid var(--color-border)" }}>
        Right
      </div>
    </HStack>
  ),
};

export const Vertical: Story = {
  render: () => (
    <VStack gap="md">
      <div style={{ padding: "8px 12px", border: "1px solid var(--color-border)" }}>
        Top
      </div>
      <div style={{ padding: "8px 12px", border: "1px solid var(--color-border)" }}>
        Bottom
      </div>
    </VStack>
  ),
};
