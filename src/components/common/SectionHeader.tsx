import { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

type Props = HTMLAttributes<HTMLDivElement> & { title: string; subtitle?: string };

export default function SectionHeader({ title, subtitle, className }: Props) {
  return (
    <div className={cn("text-center max-w-3xl mx-auto mb-10", className)}>
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      {subtitle && <p className="text-gray-600 mt-3">{subtitle}</p>}
    </div>
  );
}
