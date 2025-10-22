/* eslint-disable @typescript-eslint/no-empty-object-type */
import React from "react";
import { Toast } from "./Toast";
import type { ToastProps } from "./Toast";

export interface ToastItem extends Omit<ToastProps, "onClose"> {}

interface ToastContainerProps {
  toasts: ToastItem[];
  removeToast: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({
  toasts,
  removeToast,
}) => {
  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        display: "flex",
        flexDirection: "column-reverse",
        alignItems: "flex-end",
        zIndex: 9999,
      }}
    >
      {toasts.map((toast) => (
        <Toast key={toast.id} {...toast} onClose={(id) => removeToast(id)} />
      ))}
    </div>
  );
};
