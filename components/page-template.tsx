type PageTemplateProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageTemplate({
  title,
  description = "This page is ready for your content. Update the copy and details here whenever you are ready.",
  children,
}: PageTemplateProps) {
  return (
    <section className="page-shell">
      <article className="page-card">
        <h1>{title}</h1>
        <p className="hero-sub">{description}</p>
        {children}
      </article>
    </section>
  );
}
