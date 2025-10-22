import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Form/Input",
  component: Input,
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Password: Story = {
  args: { type: "password", placeholder: "Enter password" },
};
export const Clearable: Story = {
  args: { clearable: true, placeholder: "Clearable input" },
};
