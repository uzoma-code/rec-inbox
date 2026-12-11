import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h1 className="font-heading text-[2rem] font-semibold tracking-tight text-foreground md:text-[2.125rem]">
          {title}
        </h1>
        <p className="mt-2 text-base leading-relaxed text-muted-foreground">{description}</p>
      </div>
      {action}
    </div>
  );
}