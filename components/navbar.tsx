export default function Navbar() {
  return (
    <nav className="topbar">
      <a href="/" className="logo-link">
        <div className="logo">
          <span className="logo-dot"></span>
          Study-stic
        </div>
      </a>
      <ul className="nav-links">
        <li>
          <a href="/exams">Exams</a>
        </li>
        <li>
          <a href="/courses">Courses</a>
        </li>
        <li>
          <a href="/departments">Departments</a>
        </li>
        <li>
          <a href="/get-started" className="nav-cta">
            Get started
          </a>
        </li>
      </ul>
    </nav>
  );
}
