import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="topbar">
      <Link href="/" className="logo-link">
        <div className="logo">
          <span className="logo-dot"></span>
          Study-stic
        </div>
      </Link>
      <ul className="nav-links">
        <li>
          <Link href="/exams">Examens</Link>
        </li>
        <li>
          <Link href="/courses">Cours</Link>
        </li>
        <li>
          <Link href="/departments">Départements</Link>
        </li>
        <li>
          <Link href="/get-started" className="nav-cta">
            Commencer
          </Link>
        </li>
      </ul>
    </nav>
  );
}
