import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost" | "text" | "danger";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-body font-semibold transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50",
          variant === "primary" && "btn-primary",
          variant === "ghost" && "btn-ghost",
          variant === "text" && "text-primary hover:text-accent-deep bg-transparent px-4 py-2 rounded-pill",
          variant === "danger" && "bg-error text-white rounded-pill px-6 py-3 hover:bg-red-700",
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
