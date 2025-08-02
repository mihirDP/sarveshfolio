import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<
  HTMLInputElement,
  InputProps & {
    variant?: "default" | "glass" | "neumorphic" | "minimal";
  }
>(({ className, type, variant = "default", ...props }, ref) => {
  const variantStyles = {
    default:
      "flex h-10 w-full rounded-full border border-input bg-background px-4 py-2 text-sm shadow-sm transition-all duration-200 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
    glass:
      "flex h-10 w-full rounded-full border border-[var(--glass-border)] bg-[var(--glass-background)] backdrop-blur-md px-4 py-2 text-sm shadow-[var(--glass-shadow)] transition-all duration-200 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
    neumorphic:
      "flex h-10 w-full rounded-full border-none neumorphic-inset px-4 py-2 text-sm transition-all duration-200 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
    minimal:
      "flex h-10 w-full rounded-none border-0 border-b-2 border-input bg-transparent px-0 py-2 text-sm transition-all duration-200 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-b-primary disabled:cursor-not-allowed disabled:opacity-50",
  };

  return (
    <input
      type={type}
      className={cn(variantStyles[variant], className)}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
