import type { Meta, StoryObj } from "@storybook/react-vite";
import { Pill } from "./Pill";

const meta: Meta<typeof Pill> = {
  title: "Components/Pill",
  component: Pill,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["neutral", "primary", "success", "warning", "danger", "outline"],
    },
    size: { control: "radio", options: ["sm", "md", "lg"] },
    children: { control: "text" },
  },
  args: {
    children: "Label",
    variant: "neutral",
    size: "md",
  },
};

export default meta;
type Story = StoryObj<typeof Pill>;

export const Default: Story = {};

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <Pill {...args} variant="neutral">Neutral</Pill>
      <Pill {...args} variant="primary">Primary</Pill>
      <Pill {...args} variant="success">Success</Pill>
      <Pill {...args} variant="warning">Warning</Pill>
      <Pill {...args} variant="danger">Danger</Pill>
      <Pill {...args} variant="outline">Outline</Pill>
    </div>
  ),
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <Pill {...args} size="sm">Small</Pill>
      <Pill {...args} size="md">Medium</Pill>
      <Pill {...args} size="lg">Large</Pill>
    </div>
  ),
};

export const Dismissible: Story = {
  args: {
    variant: "primary",
    children: "Dismissible",
    onDismiss: () => alert("dismissed"),
  },
};
