import * as React from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  TextareaProps & {
    variant?: "default" | "glass" | "neumorphic" | "minimal";
  }
>(({ className, variant = "default", ...props }, ref) => {
  const variantStyles = {
    default:
      "flex min-h-[80px] w-full rounded-[var(--radius)] border border-input bg-background px-4 py-3 text-sm shadow-sm transition-all duration-200 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
    glass:
      "flex min-h-[80px] w-full rounded-[var(--radius)] border border-[var(--glass-border)] bg-[var(--glass-background)] backdrop-blur-md px-4 py-3 text-sm shadow-[var(--glass-shadow)] transition-all duration-200 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
    neumorphic:
      "flex min-h-[80px] w-full rounded-[var(--radius)] border-none neumorphic-inset px-4 py-3 text-sm transition-all duration-200 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-50",
    minimal:
      "flex min-h-[80px] w-full rounded-none border-0 border-b-2 border-input bg-transparent px-0 py-2 text-sm transition-all duration-200 ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-b-primary disabled:cursor-not-allowed disabled:opacity-50",
  };

  return (
    <textarea
      className={cn(
        variantStyles[variant as keyof typeof variantStyles],
        className
      )}
      ref={ref}
      {...props}
    />
  );
});

Textarea.displayName = "Textarea";

export { Textarea };
