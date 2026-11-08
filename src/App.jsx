import { Link,BrowserRouter,Routes,Route } from "react-router-dom";
import { Contact } from "./test/contact";
import { Students } from "./test/Students";
import { Accueil } from "./test/Accueil";
import { Navbar } from "./test/Navbar";
export default function App() {
  return (
    <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/Students" element={<Students name="taha"/> } />
        <Route path="/Contact" Component={Contact} />
      </Routes>
    </BrowserRouter>
  );
}
