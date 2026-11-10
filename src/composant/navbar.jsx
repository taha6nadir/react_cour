import './navbar.css';
import { Link } from 'react-router-dom';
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
          <Link to="/">
            <span className="nav-icon">▦</span>
            Dashboard
          </Link>
        </li>
      </ul>

      <h4>Ressources API</h4>

      <ul>
        <li>
          <Link to="/Utilisateurs">
            <span className="nav-icon">♙</span>
            Utilisateurs
            <span className="badge">5</span>
          </Link>
        </li>

        <li>
          <Link to="/Posts">
            <span className="nav-icon">▤</span>
            Posts
            <span className="badge">5</span>
          </Link>
        </li>

        <li>
          <Link to='/Commentaires'>
            <span className="nav-icon">☷</span>
            Commentaires
            <span className="badge">5</span>
          </Link>
        </li>

        <li>
          <Link href="#">
            <span className="nav-icon">✓</span>
            Tâches
            <span className="badge">5</span>
          </Link>
        </li>
      </ul>
    </aside>
  );
}

export default Navbar;
