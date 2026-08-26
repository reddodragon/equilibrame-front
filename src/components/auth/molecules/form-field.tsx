import type { InputHTMLAttributes } from "react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label: string;
}

export function FormField({ className, error, label, ...props }: FormFieldProps) {
  return (
    <label className="block space-y-2">
      <span className="font-label text-xs font-semibold text-on-surface">{label}</span>
      <Input
        aria-invalid={Boolean(error)}
        className={cn(className)}
        invalid={Boolean(error)}
        {...props}
      />
      {error ? <span className="block text-xs text-error">{error}</span> : null}
    </label>
  );
}
