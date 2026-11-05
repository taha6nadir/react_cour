function RepairCard(props) {

    const demandesFiltrees = props.demandes.filter(
        (d) => props.statut === "Tous" || d.statut === props.statut
    );

    function commencer(id) {
        props.setdemandes(prev =>
            prev.map(d => {
                if (d.id === id) {
                    return {
                        ...d,
                        statut: d.statut === "En attente"
                            ? "En cours"
                            : "Terminée"
                    };
                }
                return d;
            })
        );
    }

    function supprimer(id) {
        props.setdemandes(prev =>
            prev.filter(d => d.id !== id)
        );
    }

    return (
        <div>
            {demandesFiltrees.map(demande => (
                <div key={demande.id}>
                    <h3>{demande.nom}</h3>
                    <p>{demande.type}</p>
                    <p>{demande.probleme}</p>
                    <p>{demande.statut}</p>

                    <button
                        disabled={demande.statut === "Terminée"}
                        onClick={() => commencer(demande.id)}
                    >
                        Commencer la réparation
                    </button>

                    {demande.statut === "Terminée" && (
                        <button onClick={() => supprimer(demande.id)}>
                            Supprimer demande
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}

export default RepairCard;