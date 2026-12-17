"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "ghost" | "secondary" | "success" | "warning";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    const variants = {
      default: "bg-navy text-white hover:bg-navy-light active:bg-navy-light disabled:opacity-50 disabled:pointer-events-none",
      destructive:
        "bg-destructive text-white hover:bg-red-700 active:bg-red-700 disabled:opacity-50 disabled:pointer-events-none",
      outline:
        "border border-border bg-background hover:bg-slate-light active:bg-slate-light disabled:opacity-50 disabled:pointer-events-none",
      ghost:
        "hover:bg-slate-light active:bg-slate-light disabled:opacity-50 disabled:pointer-events-none",
      secondary:
        "bg-slate-light text-navy hover:bg-slate/200 active:bg-slate/200 disabled:opacity-50 disabled:pointer-events-none",
      success:
        "bg-success text-white hover:bg-green-700 active:bg-green-700 disabled:opacity-50 disabled:pointer-events-none",
      warning:
        "bg-warning text-white hover:bg-amber-700 active:bg-amber-700 disabled:opacity-50 disabled:pointer-events-none",
    };

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-9 rounded-md px-3",
      lg: "h-11 rounded-md px-8",
      icon: "h-10 w-10",
    };

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center rounded-md font-medium transition-all disabled:pointer-events-none disabled:opacity-50",
          "tap-highlight-transparent active:scale-[0.98]",
          variants[variant],
          sizes[size],
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button };
