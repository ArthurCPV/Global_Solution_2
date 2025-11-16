import React from "react";
import { cn } from "@/lib/utils";

export const Breadcrumb = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  );
};

export const BreadcrumbList = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLOListElement>) => {
  return (
    <ol
      className={cn("flex items-center gap-2 flex-wrap", className)}
      {...props}
    />
  );
};

export const BreadcrumbItem = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLLIElement>) => {
  return <li className={cn("flex items-center", className)} {...props} />;
};

export const BreadcrumbLink = ({
  className,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  return (
    <a
      className={cn("hover:text-foreground transition-colors", className)}
      {...props}
    />
  );
};

export const BreadcrumbSeparator = ({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span className={cn("mx-1 text-muted-foreground", className)} {...props}>
      {children || "/"}
    </span>
  );
};

export const BreadcrumbPage = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      aria-current="page"
      className={cn("font-medium text-foreground", className)}
      {...props}
    />
  );
};
