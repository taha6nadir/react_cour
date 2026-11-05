import { useState } from "react";

function AddRepaire(props) {
    const [nom, setnom] = useState("");
    const [problm, setproblm] = useState("");
    const [typevelo, settypevelo] = useState("VTT");

    function ajouterdemande(e) {
        e.preventDefault();

        props.setdemandes(prev => [
            ...prev,
            {
                id: Date.now(),
                nom: nom,
                type: typevelo,
                probleme: problm,
                statut: "En attente"
            }
        ]);

        setnom("");
        setproblm("");
    }

    return (
        <form onSubmit={ajouterdemande}>
            Nom client :
            <input
                value={nom}
                onChange={e => setnom(e.target.value)}
            />

            Description problème :
            <input
                value={problm}
                onChange={e => setproblm(e.target.value)}
            />

            Type vélo :
            <select
                value={typevelo}
                onChange={e => settypevelo(e.target.value)}
            >
                <option value="VTT">VTT</option>
                <option value="Vélo de ville">Vélo de ville</option>
                <option value="Vélo électrique">Vélo électrique</option>
            </select>

            <button type="submit">Ajouter</button>
        </form>
    );
}

export default AddRepaire;