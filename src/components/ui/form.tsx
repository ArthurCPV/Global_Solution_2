import React from "react";
import { cn } from "@/lib/utils";

export const Form = ({ children, className, ...props }: React.FormHTMLAttributes<HTMLFormElement>) => (
  <form className={cn("space-y-6", className)} {...props}>
    {children}
  </form>
);

export const FormField = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("flex flex-col gap-1", className)}>{children}</div>
);

export const FormLabel = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <label className={cn("text-sm font-medium text-foreground", className)}>{children}</label>
);

export const FormError = ({ children }: { children?: string }) =>
  children ? <p className="text-sm text-destructive">{children}</p> : null;
