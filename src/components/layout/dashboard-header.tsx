import React from "react";
import { cn } from "@/lib/utils";

interface DashboardHeaderProps {
  /** Page title displayed as a heading */
  title: string;
  /** Optional description shown below the title */
  description?: string;
  /** Optional action element (button, link, etc.) rendered on the right side */
  action?: React.ReactNode;
  /** Optional additional className for the outer container */
  className?: string;
}

export function DashboardHeader({
  title,
  description,
  action,
  className,
}: DashboardHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8",
        className
      )}
    >
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          {title}
        </h1>
        {description && (
          <p className="text-sm text-zinc-400 max-w-2xl">{description}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
