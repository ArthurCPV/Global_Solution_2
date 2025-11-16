import React from "react";
import { cn } from "@/lib/utils";

interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-2">
        {label && (
          <label className="text-sm font-medium text-foreground">
            {label}
          </label>
        )}

        <input
          type="range"
          ref={ref}
          className={cn(
            "w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-primary",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

Slider.displayName = "Slider";
