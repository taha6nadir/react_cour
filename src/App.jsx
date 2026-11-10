import Navbar from "./composant/navbar";
import Dashboard from "./composant/dashboard";
import Userlist from "./composant/utilisateur/UserList";
import { Commentaires } from "./composant/utilisateur/comentaire";
import { BrowserRouter,Route,Routes } from "react-router-dom";
function App() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" Component={Dashboard} />
          <Route path="/Utilisateurs" Component={Userlist}/>
          <Route path="/Commentaires" element={<Commentaires/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}
export default App;