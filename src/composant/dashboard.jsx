import "./dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Que voulez-vous afficher ?</h1>
      <p className="dashboard-subtitle">
        Choisissez une ressource pour consulter les données.
      </p>

      <div className="dashboard-cards">
        <button className="dashboard-card">
          <span className="card-icon">♙</span>
          <h3>Utilisateurs</h3>
          <p>Consulter les utilisateurs</p>
        </button>

        <button className="dashboard-card">
          <span className="card-icon">▤</span>
          <h3>Posts</h3>
          <p>Consulter les publications</p>
        </button>

        <button className="dashboard-card">
          <span className="card-icon">✓</span>
          <h3>Tâches</h3>
          <p>Gérer les tâches</p>
        </button>

        <button className="dashboard-card">
          <span className="card-icon">☷</span>
          <h3>Commentaires</h3>
          <p>Consulter les commentaires</p>
        </button>
      </div>
    </div>
  );
}

export default Dashboard;