import React from "react";
import { cn } from "@/lib/utils";

interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, children, ...props }, ref) => {
    return (
      <div className="w-full space-y-1 relative">
        <select
          ref={ref}
          className={cn(
            "w-full px-4 py-2 pr-10 rounded-md border bg-background text-foreground appearance-none",
            "focus:outline-none focus:ring-2 focus:ring-ring",
            "transition-colors",
            error && "border-destructive focus:ring-destructive",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            className
          )}
          {...props}
        >
          {children}
        </select>

        {/* Ícone seta */}
        <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground">
          ▼
        </span>

        {error && (
          <p className="text-xs text-destructive mt-1">{error}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
