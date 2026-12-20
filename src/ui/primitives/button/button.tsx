import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { buttonBase, buttonVariants } from "./button-presentation";

export type ButtonVariant = keyof typeof buttonVariants;

export function buttonStyles(
  variant: ButtonVariant = "primary",
  className?: string,
) {
  return cn(buttonBase, buttonVariants[variant], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonStyles(variant, className)} {...props} />;
}
