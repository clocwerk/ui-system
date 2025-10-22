import type { Meta, StoryObj } from "@storybook/react";
import React from "react";
import { ToastContainer } from "./ToastContainer";
import type { ToastType } from "./Toast";
import { useToast } from "./hooks/useToast";
import { Button } from "../../stories/Button";

interface ToastDemoArgs {
  message: string;
  duration: number;
  showCloseButton: boolean;
  type: ToastType;
}

const ToastDemo: React.FC<ToastDemoArgs> = ({
  message,
  duration,
  showCloseButton,
  type,
}) => {
  const { toasts, addToast, removeToast } = useToast();

  return (
    <div>
      <Button
        label={`Show ${type} toast`}
        onClick={() =>
          addToast({
            message: message || `${type} toast`,
            type,
            duration,
            showCloseButton,
          })
        }
      />
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

const meta: Meta<typeof ToastDemo> = {
  title: "Feedback/Toast",
  component: ToastDemo,
  argTypes: {
    message: { control: "text" },
    duration: { control: "number" },
    showCloseButton: { control: "boolean" },
    type: {
      control: { type: "radio" },
      options: ["success", "error", "info", "warning"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof ToastDemo>;

export const Playground: Story = {
  args: {
    duration: 3000,
    showCloseButton: true,
    type: "success",
  },
};
