import React from "react";
import { cn } from "@/lib/utils";

interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Switch = ({ className, ...props }: SwitchProps) => {
  return (
    <label className="inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        className="sr-only peer"
        {...props}
      />

      <div
        className={cn(
          "w-11 h-6 rounded-full border transition-all",
          "bg-muted peer-checked:bg-primary peer-checked:border-primary",
          "relative flex items-center",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          className
        )}
      >
        <span
          className={cn(
            "absolute left-1 w-4 h-4 rounded-full bg-white shadow transition-all",
            "peer-checked:translate-x-5"
          )}
        />
      </div>
    </label>
  );
};
