import Headers from "../header/header";
import Footer from "../footer/footer";
import Other from "./other";
import General from "./general";
import Detail from "./detail";
function Profil() {
  return (
    <div className="app">
      <Headers />

      <main className="main-content">
        <Detail />

        <div className="right-content">
          <General />
          <Other />
        </div>
      </main>

      <Footer />
    </div>
  );
}
export default Profil;
