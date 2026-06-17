type PageHeaderProps = {
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <section className="bg-brand-navy py-12 text-white sm:py-16">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h1 className="mb-3 text-3xl font-bold uppercase tracking-wide sm:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto max-w-2xl text-slate-300">{description}</p>
        )}
        <div className="mx-auto mt-4 h-1 w-16 bg-brand-green" />
      </div>
    </section>
  );
}
