import type { ReactNode } from "react";

type PolicyLayoutProps = {
  title: string;
  updated: string;
  children: ReactNode;
};

export function PolicyLayout({ title, updated, children }: PolicyLayoutProps) {
  return (
    <article className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">Meridian</p>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">Last updated: {updated}</p>
      </header>
      <div className="prose prose-sm max-w-none space-y-4 text-muted-foreground [&_h2]:text-foreground [&_h2]:text-lg [&_h2]:font-semibold [&_p]:leading-relaxed">
        {children}
      </div>
    </article>
  );
}
