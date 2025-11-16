// src/components/ui/accordion.tsx
import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface AccordionProps {
  children: React.ReactNode;
  type?: "single" | "multiple";
  defaultOpen?: number[];
  className?: string;
}

interface AccordionItemProps {
  index?: number;
  title: string;
  children: React.ReactNode;
  openItems?: number[];
  setOpenItems?: React.Dispatch<React.SetStateAction<number[]>>;
  type?: "single" | "multiple";
}

export const Accordion = ({
  children,
  type = "single",
  defaultOpen = [],
  className,
}: AccordionProps) => {
  const [openItems, setOpenItems] = useState<number[]>(defaultOpen);

  return (
    <div className={cn("w-full space-y-4", className)}>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;

        return React.cloneElement(child, {
          index,
          openItems,
          setOpenItems,
          type,
        } as Partial<AccordionItemProps>);
      })}
    </div>
  );
};

export const AccordionItem = ({
  index = 0,
  title,
  children,
  openItems = [],
  setOpenItems = () => {},
  type = "single",
}: AccordionItemProps) => {
  const isOpen = openItems.includes(index);

  const toggle = () => {
    if (type === "single") {
      setOpenItems(isOpen ? [] : [index]);
    } else {
      setOpenItems(
        isOpen
          ? openItems.filter((i) => i !== index)
          : [...openItems, index]
      );
    }
  };

  return (
    <div className="border border-border/50 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 bg-card/95 backdrop-blur-sm">
      {/* Trigger */}
      <button
        onClick={toggle}
        className={cn(
          "w-full flex items-center justify-between px-6 py-5 text-left font-bold text-lg transition-all",
          isOpen ? "bg-primary/10 text-primary" : "text-foreground hover:bg-accent/10"
        )}
        aria-expanded={isOpen}
      >
        {title}
        <svg
          className={cn(
            "w-6 h-6 transition-transform duration-300",
            isOpen && "rotate-180"
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Content */}
      <div
        className={cn(
          "overflow-hidden transition-all duration-500 ease-in-out",
          isOpen ? "max-h-96 px-6 py-4" : "max-h-0"
        )}
      >
        <div className="text-muted-foreground text-base leading-relaxed">{children}</div>
      </div>
    </div>
  );
};