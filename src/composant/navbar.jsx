import './navbar.css';

function Navbar() {
  return (
    <aside className="navbar">
      <div className="donne_personnel">
        <img src="" alt="Logo" />
        <h3>JSONPlaceholder</h3>
        <p>Studio · TP React</p>
      </div>

      <h4>Espace de travail</h4>

      <ul>
        <li>
          <a href="#">
            <span className="nav-icon">▦</span>
            Dashboard
          </a>
        </li>
      </ul>

      <h4>Ressources API</h4>

      <ul>
        <li>
          <a href="#">
            <span className="nav-icon">♙</span>
            Utilisateurs
            <span className="badge">5</span>
          </a>
        </li>

        <li>
          <a href="#">
            <span className="nav-icon">▤</span>
            Posts
            <span className="badge">5</span>
          </a>
        </li>

        <li>
          <a href="#">
            <span className="nav-icon">☷</span>
            Commentaires
            <span className="badge">5</span>
          </a>
        </li>

        <li>
          <a href="#">
            <span className="nav-icon">✓</span>
            Tâches
            <span className="badge">5</span>
          </a>
        </li>
      </ul>
    </aside>
  );
}

export default Navbar;
