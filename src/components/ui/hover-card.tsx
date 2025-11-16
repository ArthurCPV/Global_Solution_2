import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface HoverCardProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const HoverCard = ({ trigger, children, className }: HoverCardProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Trigger */}
      {trigger}

      {/* Card */}
      {open && (
        <div
          className={cn(
            "absolute z-40 top-full mt-2 w-64 rounded-lg border bg-card shadow p-4 animate-fade-in",
            className
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
};
