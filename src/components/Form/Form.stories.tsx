import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "../Button/Button";
import { Input } from "../Input/Input";
import { Form } from "./Form";

const meta = {
  title: "Components/Form",
  component: Form,
  tags: ["autodocs"],
  args: {
    title: "Create account",
    description: "Use your work email to sign up.",
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Form {...args}>
      <Input label="Name" placeholder="Jane Doe" />
      <Input label="Email" placeholder="jane@company.com" type="email" />
      <Button>Continue</Button>
    </Form>
  ),
};
