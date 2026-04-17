import type { InputHTMLAttributes } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  id: string;
};

export function Input({ label, id, className, ...props }: InputProps) {
  return (
    <label htmlFor={id} className="flex flex-col gap-2 text-sm text-text">
      <span>{label}</span>
      <input
        id={id}
        className={twMerge(
          clsx(
            "rounded-xl border border-border bg-surface px-3 py-2 text-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary",
          ),
          className,
        )}
        {...props}
      />
    </label>
  );
}
