import type { ReactNode } from "react";
import { clsx } from "@/lib/clsx";

const SIZE_CLASSES = {
  sm: "h-6 w-6",
  md: "h-10 w-10",
};

export function IconBadge({
  children,
  size = "md",
  className,
}: {
  children: ReactNode;
  size?: keyof typeof SIZE_CLASSES;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700",
        SIZE_CLASSES[size],
        className,
      )}
    >
      {children}
    </span>
  );
}
