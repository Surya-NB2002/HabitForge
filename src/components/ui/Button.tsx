import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  children: ReactNode;
};

const variantMap: Record<ButtonVariant, string> = {
  primary: "bg-primary text-white shadow-sm hover:opacity-90",
  secondary: "border border-border bg-surface text-text hover:bg-background",
  ghost: "bg-transparent text-text hover:bg-background",
};

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={twMerge(
        clsx(
          "rounded-xl px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-60",
          variantMap[variant],
        ),
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
