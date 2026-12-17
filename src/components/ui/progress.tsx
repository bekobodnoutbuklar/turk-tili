"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
}
const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value, ...props }, ref) => (
    <div
      ref={ref}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn(
        "relative w-full overflow-hidden rounded-full border border-border bg-slate-light",
        className,
      )}
      {...props}
    >
      <div className="relative h-full flex items-center overflow-hidden rounded-full bg-navy" style={{ width: `${value ?? 0}%` }} />
    </div>
  ),
);
Progress.displayName = "Progress";

export { Progress };
