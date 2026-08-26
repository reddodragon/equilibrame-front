import * as React from "react";
import { ChevronDown } from "lucide-react";
import { ControlShell } from "@/components/ui/control-shell";
import { cn } from "@/lib/utils";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  controlClassName?: string;
  invalid?: boolean;
  sizeClassName?: string;
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, controlClassName, invalid = false, sizeClassName, ...props }, ref) => {
    return (
      <ControlShell
        className={controlClassName}
        invalid={invalid}
        rightAdornment={<ChevronDown aria-hidden="true" className="h-4 w-4 text-on-surface-variant/70" />}
        sizeClassName={sizeClassName}
      >
        <select
          className={cn(
            "h-full w-full cursor-pointer appearance-none bg-transparent px-4 pr-11 text-sm font-body text-on-surface outline-none disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
          ref={ref}
          {...props}
        />
      </ControlShell>
    );
  }
);
Select.displayName = "Select";

export { Select };
