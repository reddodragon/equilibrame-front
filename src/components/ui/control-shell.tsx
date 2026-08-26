import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ControlShellProps extends PropsWithChildren {
  className?: string;
  invalid?: boolean;
  rightAdornment?: ReactNode;
  sizeClassName?: string;
}

export function ControlShell({
  children,
  className,
  invalid = false,
  rightAdornment,
  sizeClassName = "h-12",
}: ControlShellProps) {
  return (
    <div
      className={cn(
        "relative flex w-full items-center rounded-lg border border-surface-container bg-white transition focus-within:ring-1 focus-within:ring-accent-stone",
        invalid && "border-[#e3aaa4] bg-[#fff8f7]",
        sizeClassName,
        className
      )}
    >
      {children}
      {rightAdornment ? (
        <div className="absolute right-4 top-1/2 -translate-y-1/2">{rightAdornment}</div>
      ) : null}
    </div>
  );
}
