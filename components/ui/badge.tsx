import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary/80 hover:shadow-[0_0_10px_rgba(var(--primary)/0.5)] hover:scale-105",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-sm hover:scale-105",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80 hover:shadow-sm hover:scale-105",
        outline: "text-foreground hover:bg-accent/50 hover:scale-105",
        glass:
          "border-[var(--glass-border)] bg-[var(--glass-background)] backdrop-blur-md text-foreground hover:shadow-[var(--glass-shadow)] hover:scale-105",
        soft: "border-transparent bg-primary/10 text-primary hover:bg-primary/20 hover:scale-105",
        pill: "border-transparent bg-background shadow-[0_2px_5px_rgba(0,0,0,0.05)] dark:shadow-[0_2px_5px_rgba(0,0,0,0.1)] text-foreground hover:shadow-[0_4px_10px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_4px_10px_rgba(0,0,0,0.2)] hover:scale-105",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
