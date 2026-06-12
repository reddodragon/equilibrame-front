import type { InputHTMLAttributes } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label: string;
}

export function FormField({ className, error, label, ...props }: FormFieldProps) {
  return (
    <label className="space-y-2 text-sm font-medium text-on-surface">
      <span>{label}</span>
      <Input
        aria-invalid={Boolean(error)}
        className={cn(
          "h-12 rounded-2xl border bg-surface px-4 py-3 shadow-none focus-visible:ring-2 focus-visible:ring-primary/20",
          error && "border-red-300 bg-red-50/60",
          className
        )}
        {...props}
      />
      {error ? <span className="block text-xs text-error">{error}</span> : null}
    </label>
  );
}
