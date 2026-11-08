import { Link,BrowserRouter,Routes,Route } from "react-router-dom";
import { Contact } from "./test/contact";
import { Students } from "./test/Students";
import { Accueil } from "./test/Accueil";
import { Navbar } from "./test/Navbar";
import { NotFound } from "./test/NotFound";
import "./App.css"
export default function App() {
  return (
    <div>
    <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Accueil />} />

        <Route path="/Students" element={<Students name="taha"/> } />
        <Route path="/Contact/:id" Component={Contact} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </div>

  );
}
