import React from "react";
import { cn } from "@/lib/utils";

interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, ...props }, ref) => {
    return (
      <label className="inline-flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          ref={ref}
          className={cn(
            "peer h-4 w-4 rounded border border-border bg-background",
            "checked:bg-primary checked:border-primary",
            "focus:outline-none focus:ring-2 focus:ring-ring",
            className
          )}
          {...props}
        />

        {/* Ícone ✔ */}
        <span
          className={cn(
            "pointer-events-none absolute text-primary-foreground",
            "opacity-0 peer-checked:opacity-100 text-xs translate-x-[4px]"
          )}
        >
          ✓
        </span>
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
