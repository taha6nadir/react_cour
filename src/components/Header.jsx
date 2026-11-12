function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="Atelier Astréa, accueil">
        <span className="brand-mark" aria-hidden="true">✦</span>
        <span>
          <strong>ASTRÉA</strong>
          <small>ATELIER D’ALCHIMIE</small>
        </span>
      </a>
      <div className="academy-label">
        <span className="status-dot" />
        <span>ACADÉMIE DES ARCANES</span>
      </div>
      <div className="apprentice">
        <span className="apprentice-avatar">A</span>
        <span>Apprenti alchimiste</span>
      </div>
    </header>
  );
}

export default Header;
