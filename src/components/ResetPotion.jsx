import { useDispatch } from 'react-redux';
import { resetWorkshop } from '../Redux/Actions';

function ResetPotion() {
  const dispatch = useDispatch();

  return (
    <section className="reset-panel">
      <div className="reset-icon" aria-hidden="true">↺</div>
      <div className="reset-copy">
        <h2>Un nouveau départ</h2>
        <p>
          Restaure l'état initial de l'atelier : les 3 potions de départ,
          l'inventaire d'ingrédients complet, les filtres et le formulaire.
        </p>
      </div>
      <button className="button button-secondary" type="button" onClick={() => dispatch(resetWorkshop())}>
        Réinitialiser l’atelier
      </button>
    </section>
  );
}

export default ResetPotion;
