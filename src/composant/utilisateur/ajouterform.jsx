import { useState } from "react";
import "./ajouterform.css";
import { useNavigate } from "react-router-dom";

function AjouterForm(props) {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const navigation=useNavigate()
  
  return (
    <div className="ajouter-form">
      <div className="form-page-header">
        <div className="form-title-group">
          <h2>Créer utilisateur</h2>
          <p>Complétez les informations du nouvel élément.</p>
        </div>
        <button type="button" className="back-button" onClick={()=>props.setShowForm(false)}>
          ← Retour
        </button>
      </div>

      <div className="user-form-card">
        <div className="user-form-header">
          <h3>Informations de l'élément</h3>
          <span className="user-tag">UTILISATEURS</span>
        </div>

        <form className="user-form" onSubmit={(e)=>{
          e.preventDefault
          props.Enregistrer({name})
          }}>
          <div className="user-form-grid">
            <div className="field-group">
              <label htmlFor="name">Nom complet <span>*</span></label>
              <input
                onChange={(e) => setName(e.target.value)}
                type="text"
                id="name"
                name="name"
                value={name}
                placeholder="Nom complet"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="username">Nom d'utilisateur <span>*</span></label>
              <input
                onChange={(e) => setUsername(e.target.value)}
                type="text"
                id="username"
                name="username"
                value={username}
                placeholder="Nom d'utilisateur"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="email">Adresse e-mail <span>*</span></label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                id="email"
                name="email"
                value={email}
                placeholder="Adresse e-mail"
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="phone">Téléphone</label>
              <input
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                id="phone"
                name="phone"
                value={phone}
                placeholder="Téléphone"
              />
            </div>

            <div className="field-group full-width">
              <label htmlFor="website">Site web</label>
              <input
                onChange={(e) => setWebsite(e.target.value)}
                type="text"
                id="website"
                name="website"
                value={website}
                placeholder="Site web"
              />
            </div>
          </div>

          <div className="user-form-actions">
            <button type="button" className="cancel-button" onClick={()=>props.setShowForm(false)}>
              Annuler
            </button>
            <button type="submit" className="submit-button">
              ✓ Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AjouterForm;
