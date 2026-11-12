import { useDispatch } from 'react-redux';
import { deletePotion, toggleFavorite } from '../Redux/Actions';

const categoryLabels = {
  soin: 'Soin',
  magie: 'Magie',
  protection: 'Protection',
};

const rarityLabels = {
  commune: 'Commune',
  rare: 'Rare',
  legendaire: 'Légendaire',
};

function PotionCard({ potion }) {
  const dispatch = useDispatch();

  return (
    <article className={`potion-card rarity-${potion.rarity}`}>
      <div className="potion-card-top">
        <span className={`potion-emblem category-${potion.category}`} aria-hidden="true">
          {potion.category === 'soin' ? '✚' : potion.category === 'magie' ? '✧' : '⬡'}
        </span>
        <button
          className={`favorite-button ${potion.favorite ? 'is-favorite' : ''}`}
          type="button"
          aria-label={potion.favorite ? `Retirer ${potion.name} des favorites` : `Ajouter ${potion.name} aux favorites`}
          aria-pressed={potion.favorite}
          onClick={() => dispatch(toggleFavorite(potion.id))}
        >
          {potion.favorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="potion-card-info">
        <div className="potion-tags">
          <span className={`category-tag tag-${potion.category}`}>{categoryLabels[potion.category]}</span>
          <span className={`rarity-tag tag-${potion.rarity}`}>{rarityLabels[potion.rarity]}</span>
        </div>
        <h3>{potion.name}</h3>
      </div>
      <div className="potion-card-bottom">
        <div className="potion-price">
          <span>VALEUR</span>
          <strong>{potion.price.toLocaleString('fr-FR')} <small>PO</small></strong>
        </div>
        <button
          className="delete-button"
          type="button"
          aria-label={`Supprimer ${potion.name}`}
          onClick={() => dispatch(deletePotion(potion.id))}
        >
          <span aria-hidden="true">×</span> Supprimer
        </button>
      </div>
    </article>
  );
}

export default PotionCard;
