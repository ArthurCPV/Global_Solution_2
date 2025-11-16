import type { ReactNode } from "react";

interface AlertProps {
  children: ReactNode;
  variant?: "default" | "destructive";
}

export function Alert({ children, variant = "default" }: AlertProps) {
  const base =
    "w-full p-4 rounded-lg border text-sm flex flex-col gap-1";

  const variants = {
    default: "bg-white dark:bg-neutral-900 border-gray-300",
    destructive: "bg-red-50 border-red-600 text-red-700",
  };

  return <div className={`${base} ${variants[variant]}`}>{children}</div>;
}

export function AlertTitle({ children }: { children: ReactNode }) {
  return <h5 className="font-semibold">{children}</h5>;
}

export function AlertDescription({ children }: { children: ReactNode }) {
  return <p className="text-sm">{children}</p>;
}
