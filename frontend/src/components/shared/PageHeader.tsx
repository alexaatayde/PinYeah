import type { ReactNode } from "react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  note?: string;
}

export default function PageHeader({ title, subtitle, actions, note }: PageHeaderProps) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="font-sans text-display-lg font-bold text-on-surface">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 font-sans text-title-sm text-on-surface-variant">
            {subtitle}
          </p>
        )}
        {note && (
          <p className="mt-1 font-sans text-body-base italic text-on-surface-variant">
            {note}
          </p>
        )}
      </div>
      {actions && <div className="flex items-center gap-4">{actions}</div>}
    </div>
  );
}
