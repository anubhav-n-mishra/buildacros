"use client";

import { cn } from "@/lib/utils/cn";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", glow, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative inline-flex items-center justify-center font-medium transition-all duration-300 rounded-lg cursor-pointer whitespace-nowrap",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          // Variants
          variant === "primary" &&
            "bg-accent text-white hover:bg-accent-light active:bg-accent-dark",
          variant === "secondary" &&
            "bg-bg-tertiary text-text-primary hover:bg-bg-hover border border-border hover:border-border-hover",
          variant === "ghost" &&
            "bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-tertiary",
          variant === "outline" &&
            "bg-transparent text-text-primary border border-border hover:border-accent hover:text-accent",
          // Sizes
          size === "sm" && "text-sm px-4 py-2 gap-2",
          size === "md" && "text-sm px-6 py-3 gap-2",
          size === "lg" && "text-base px-8 py-4 gap-3",
          // Glow
          glow && "shadow-[0_0_20px_var(--color-accent-glow)] hover:shadow-[0_0_30px_var(--color-accent-glow)]",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
