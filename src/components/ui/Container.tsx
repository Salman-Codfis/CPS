import { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

export default function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("max-w-6xl mx-auto px-6", className)} {...props} />;
}
