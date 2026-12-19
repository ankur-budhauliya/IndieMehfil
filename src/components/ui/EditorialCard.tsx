import * as React from "react";
import { cn } from "@/lib/utils";

interface EditorialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  surface?: "dark" | "light";
  interactive?: boolean;
}

export function EditorialCard({
  surface = "dark",
  interactive = true,
  className,
  children,
  ...props
}: EditorialCardProps) {
  const baseClass =
    surface === "light" ? "card-editorial-light" : "card-editorial";

  return (
    <div
      className={cn(
        baseClass,
        !interactive && "hover:border-white/12",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
