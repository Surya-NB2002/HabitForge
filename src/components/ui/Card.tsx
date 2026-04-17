import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export function Card({ children, className = "" }: CardProps) {
  return (
    <section
      className={`rounded-2xl border border-border bg-surface p-5 shadow-sm ring-1 ring-black/5 ${className}`}
    >
      {children}
    </section>
  );
}
