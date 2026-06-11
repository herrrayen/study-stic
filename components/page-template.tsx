type PageTemplateProps = {
  title: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageTemplate({
  title,
  description = "Cette page est prête à recevoir votre contenu. Ajoutez les informations dès qu'elles sont disponibles.",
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
