function SearchRepaire(props) {
    return (
        <div>
            <select
                onChange={(e) => props.setStatut(e.target.value)}
            >
                <option value="Tous">Tous</option>
                <option value="En attente">En attente</option>
                <option value="En cours">En cours</option>
                <option value="Terminée">Terminée</option>
            </select>
        </div>
    );
}

export default SearchRepaire;