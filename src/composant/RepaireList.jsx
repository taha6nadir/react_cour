import { useState } from "react";
import SearchRepaire from "./serchRepaire";
import RepairCard from "./RepairCard";
import AddRepaire from "./AddRepaire";

function RepairList() {
    const [statut, setStatut] = useState("Tous");

    const [demandes, setdemandes] = useState([
        {
            id: 1,
            nom: "Taha",
            type: "VTT",
            probleme: "probleme de frein",
            statut: "En attente"
        }
    ]);
    return (
        <div>
            <SearchRepaire setStatut={setStatut} />

            <RepairCard
                demandes={demandes}
                setdemandes={setdemandes}
                statut={statut}
            />

            <AddRepaire setdemandes={setdemandes} />
        </div>
    );
}

export default RepairList;