import * as React from "react";
import type { ReactNode } from "react";
import { ControlShell } from "@/components/ui/control-shell";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  controlClassName?: string;
  invalid?: boolean;
  rightAdornment?: ReactNode;
  sizeClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      controlClassName,
      invalid = false,
      rightAdornment,
      sizeClassName,
      type,
      ...props
    },
    ref
  ) => {
    return (
      <ControlShell
        className={controlClassName}
        invalid={invalid}
        rightAdornment={rightAdornment}
        sizeClassName={sizeClassName}
      >
        <input
          type={type}
          className={cn(
            "h-full w-full bg-transparent px-4 text-sm font-body text-on-surface placeholder:text-on-surface-variant/50 outline-none disabled:cursor-not-allowed disabled:opacity-50",
            rightAdornment && "pr-20",
            className
          )}
          ref={ref}
          {...props}
        />
      </ControlShell>
    );
  }
);
Input.displayName = "Input";

export { Input };
