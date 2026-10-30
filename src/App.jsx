import Navbar from "./composant/navbar";
import Dashboard from "./composant/dashboard";
import Userlist from "./composant/utilisateur/UserList";
function App() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Navbar />
      {/* <Dashboard /> */}
      <Userlist />
    </div>
  );
}
export default App;