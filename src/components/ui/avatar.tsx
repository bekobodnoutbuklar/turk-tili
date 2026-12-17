"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
}
const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(({ className, src, alt, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("relative flex shrink-0 overflow-hidden rounded-full", className)}
    {...props}
  >
    {src ? <img src={src} alt={alt} className="aspect-square w-full h-full object-cover" /> : null}
  </div>
));
Avatar.displayName = "Avatar";

export { Avatar };
