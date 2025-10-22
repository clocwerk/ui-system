/* eslint-disable @typescript-eslint/no-empty-object-type */
import { useState, useCallback } from "react";
import type { ToastProps } from "../Toast";

export interface ToastItem extends Omit<ToastProps, "onClose"> {}

export const useToast = () => {
  const [toasts, setToasts] = useState<Omit<ToastProps, "onClose">[]>([]);

  const addToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, ...toast }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { toasts, addToast, removeToast };
};
