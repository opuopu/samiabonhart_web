import type { ComponentProps, ReactNode } from "react";
import Icon from "./Icon";

export type ButtonVariant = "primary" | "light" | "outline";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-cream hover:bg-inverse",
  light: "bg-cream text-brand hover:bg-white",
  outline: "border border-cream/40 text-cream hover:bg-cream/10",
};

type Props = {
  variant?: ButtonVariant;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
} & ComponentProps<"button">;

/** Class string for styling an <a> like a Button. */
export function buttonClasses(variant: ButtonVariant = "primary", className = "") {
  return `inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-colors ${variants[variant]} ${className}`;
}

export default function Button({
  variant = "primary",
  arrow = false,
  children,
  className = "",
  type = "button",
  ...props
}: Props) {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...props}>
      {children}
      {arrow && <Icon name="arrow-right" size={18} />}
    </button>
  );
}
