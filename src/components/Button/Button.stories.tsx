import type { Meta, StoryObj } from "@storybook/react";

import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Button",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
  },
};

export const Tertiary: Story = {
  args: {
    variant: "tertiary",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const AsLink: Story = {
  args: {
    href: "https://example.com",
    children: "Button Link",
  },
};

export const States: Story = {
  render: () => {
    const items = [
      { label: "Default", props: {} },
      { label: "Hover", props: { variant: "primary", className: "is-hovered" } },
      { label: "Active", props: { variant: "primary", className: "is-active" } },
      { label: "Focus", props: { variant: "primary", className: "is-focused" } },
      { label: "Disabled", props: { disabled: true } },
      { label: "Loading", props: { isLoading: true, loadingText: "Loading" } },
      { label: "Selected", props: { isSelected: true } },
      { label: "Pressed", props: { isPressed: true } },
      { label: "Visited", props: { href: "https://example.com" } },
      { label: "Expanded", props: { isExpanded: true } },
      { label: "Invalid", props: { isInvalid: true } },
      { label: "Success", props: { variant: "success" } },
      { label: "Warning", props: { variant: "warning" } },
      { label: "Danger", props: { variant: "danger" } },
      { label: "Outline", props: { variant: "outline" } },
      { label: "Ghost", props: { variant: "ghost" } },
    ] as const;

    return (
      <div
        style={{
          display: "grid",
          gap: "12px",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        }}
      >
        {items.map((item) => (
          <div key={item.label} style={{ display: "grid", gap: "6px" }}>
            <span style={{ fontSize: 12, color: "var(--color-text-muted)" }}>
              {item.label}
            </span>
            <Button {...item.props}>{item.label}</Button>
          </div>
        ))}
      </div>
    );
  },
};
