interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="flex flex-col items-center justify-center py-24">
      <h1 className="font-sans text-display-lg font-bold text-on-surface">
        {title}
      </h1>
      <p className="mt-2 text-on-surface-variant">{description}</p>
      <div className="mt-8 rounded-xl border border-outline-variant bg-surface-container-lowest p-12 shadow-sm">
        <p className="font-mono text-label-mono text-on-surface-variant">
          Coming soon
        </p>
      </div>
    </div>
  );
}
