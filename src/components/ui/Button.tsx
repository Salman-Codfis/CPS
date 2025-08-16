import { ButtonHTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
};

const base = "rounded-2xl font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2";
const sizes = {
  sm: "px-3 py-2 text-sm",
  md: "px-4 py-2",
  lg: "px-6 py-3 text-lg"
};
const variants = {
  solid: "bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-300",
  outline: "border border-brand-600 text-brand-700 hover:bg-brand-50 focus:ring-brand-300",
  ghost: "text-brand-700 hover:bg-brand-50 focus:ring-brand-300"
};

export default function Button({ className, variant = "solid", size = "md", ...props }: Props) {
  return <button className={cn(base, sizes[size], variants[variant], className)} {...props} />;
}
