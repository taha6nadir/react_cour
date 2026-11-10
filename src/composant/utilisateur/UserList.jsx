import "./UserList.css"
import AjouterForm from "./ajouterform";
import { useState,useEffect } from "react";
function Userlist() {
  const [users, setusers] = useState([]);
  const [filterusersnom,setfilterusersnom]=useState([])
  const [filtrer,setfiltrer]=useState([])
  useEffect(()=>{
    const getdata = async () => {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const users = await response.json();
      setfilterusersnom([...users])
      return users;
    };
    getdata().then((users) => setusers(users));

  },[])
  useEffect(()=>{setfilterusersnom([...users])},[users])
  useEffect(()=>{
    setfiltrer([...filterusersnom])
  },[filterusersnom])
  function supprimer(id) {
    setusers(users.filter((user) => user.id !== id));
  }

  function setsearchTerm(term) {
    const filtertable = users.filter((user) =>
      user.name.toLowerCase().includes(term.toLowerCase()),
    );
    setfilterusersnom(filtertable);
  }
  
  function setselectTerm(term) {
    let filteredUsers = [...filterusersnom];
    if (term === "5") {
      filteredUsers = filteredUsers.slice(0, 5);
    } else if (term === "10") {

      filteredUsers = filteredUsers.slice(0, 10);
    }
    setfiltrer(filteredUsers);
  }

  function setselectnb(term) {
    let sortedUsers = [...filterusersnom];
    if (term === "ID croissant") {
      sortedUsers.sort((a, b) => a.id - b.id);
    } else if (term === "ID décroissant") {
      sortedUsers.sort((a, b) => b.id - a.id);
    }
    setfiltrer(sortedUsers);
  }
  function Enregistrer(user){
    setusers([...users,user])
  }

  const [showForm, setShowForm] = useState(false);
  return (
    <div className="users-page">
      <div className="page-header">
        <div>
          <h1>Utilisateurs</h1>
          <p>Profils, coordonnées et informations des utilisateurs.</p>
        </div>

        <button className="add-btn" onClick={() => setShowForm(true)}>
          + Ajouter
        </button>
        {showForm && (
          <div className="modal-overlay">
            <div className="ajouter-form">
              <AjouterForm Enregistrer={Enregistrer} setShowForm={setShowForm}/>
            </div>
          </div>
        )}
      </div>

      <div className="users-container">
        <div className="filters">
          <input
            type="text"
            placeholder="⌕  Rechercher..."
            onChange={(e) => setsearchTerm(e.target.value)}
          />

          <select onChange={(e) => setselectTerm(e.target.value)}>
            <option>Tous les éléments</option>
            <option value="5">5 éléments</option>
            <option value="10">10 éléments</option>
          </select>

          <select onChange={(e) => setselectnb(e.target.value)}>
            <option>ID croissant</option>
            <option>ID décroissant</option>
          </select>

          <button className="reset-btn" onClick={()=>{
            setfilterusersnom([...users])
          }}>
            Réinitialiser
          </button>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>UTILISATEUR</th>
                <th>E-MAIL</th>
                <th>TÉLÉPHONE</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filtrer.map((user) => (
                <tr key={user.id}>
                  <td>
                    <span className="user-id">#{user.id}</span>
                  </td>
                  <td>
                    <strong>
                      <a href="#">{user.name}</a>
                    </strong>
                    <small>{user.username}</small>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td className="actions">
                    ↗ ✎ <button onClick={() => supprimer(user.id)}>⌫</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Userlist;
