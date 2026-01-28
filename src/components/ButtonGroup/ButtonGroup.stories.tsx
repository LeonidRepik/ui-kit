import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "../Button/Button";
import { ButtonGroup } from "./ButtonGroup";

const meta = {
  title: "Actions/ButtonGroup",
  component: ButtonGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <ButtonGroup>
      <Button>First</Button>
      <Button variant="secondary">Second</Button>
    </ButtonGroup>
  ),
};
