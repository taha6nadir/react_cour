import "./UserList.css";
import { useState } from "react";
function Userlist() {
    const [users, setusers] = useState([]);
    function getUsers() {
      const getdata = async () => {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users",
        );
        const userss = await response.json();
        return userss;
      };
      getdata().then((userss) => setusers(userss));
  }  
  console.log(users);
  
  return (
    
    <div className="users-page">
      <button onClick={getUsers}>afficher</button>
      <div className="page-header">
        <div>
          <h1>Utilisateurs</h1>
          <p>Profils, coordonnées et informations des utilisateurs.</p>
        </div>

        <button className="add-btn">+ Ajouter</button>
      </div>

      <div className="users-container">
        <div className="filters">
          <input type="text" placeholder="⌕  Rechercher..." />

          <select>
            <option>Tous les éléments</option>
            <option>5 éléments</option>
            <option>10 éléments</option>
          </select>

          <select>
            <option>ID croissant</option>
            <option>ID décroissant</option>
          </select>

          <button className="reset-btn">Réinitialiser</button>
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
              {users.map((user) => (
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
                  <td className="actions">↗ ✎ ⌫</td>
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
