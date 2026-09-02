import { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export default function Button({
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-full bg-[var(--primary)] px-6 py-3 text-white font-medium transition-all duration-300 hover:scale-105 hover:bg-[var(--accent)]",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}