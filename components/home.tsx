export default function Home() {
  return (
    <section className="page-shell">
      <article className="page-card hero-card">
        <div className="hero-content">
          <h1>
            Votre campus. Vos <em>ressources</em>. Tout au même endroit.
          </h1>
          <p className="hero-sub">
            Consultez les anciens examens, accédez aux supports de cours et
            préparez-vous plus efficacement. Tout ce dont un étudiant ISTIC a
            besoin, organisé et facile à retrouver.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Voir les examens →</button>
            <button className="btn-ghost">Explorer les cours</button>
          </div>
        </div>
      </article>
    </section>
  );
}
