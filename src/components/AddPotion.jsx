import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addPotion } from '../Redux/Actions';

function AddPotion() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('soin');
  const [rarity, setRarity] = useState('commune');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    const numericPrice = Number(price);

    if (!trimmedName || price === '' || !Number.isFinite(numericPrice) || numericPrice < 0) {
      setError('Renseignez un nom et un prix valide pour votre potion.');
      return;
    }

    dispatch(
      addPotion({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: trimmedName,
        category,
        rarity,
        price: numericPrice,
        favorite: false,
      })
    );
    setName('');
    setCategory('soin');
    setRarity('commune');
    setPrice('');
    setError('');
  }

  return (
    <section className="panel add-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">VOTRE PROCHAINE CRÉATION</span>
          <h2>Créer une potion</h2>
        </div>
        <span className="heading-symbol" aria-hidden="true">＋</span>
      </div>
      <form className="potion-form" onSubmit={handleSubmit} noValidate>
        <label>
          Nom de la potion
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ex. Élixir de bravoure"
            required
          />
        </label>
        <div className="form-row">
          <label>
            Catégorie
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option value="soin">Soin</option>
              <option value="magie">Magie</option>
              <option value="protection">Protection</option>
            </select>
          </label>
          <label>
            Rareté
            <select value={rarity} onChange={(event) => setRarity(event.target.value)}>
              <option value="commune">Commune</option>
              <option value="rare">Rare</option>
              <option value="legendaire">Légendaire</option>
            </select>
          </label>
        </div>
        <label>
          Prix en pièces d’or
          <div className="price-input">
            <input
              type="number"
              min="0"
              step="1"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder="0"
              required
            />
            <span>PO</span>
          </div>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="button button-primary submit-button" type="submit">
          <span aria-hidden="true">✦</span> Ajouter à l’atelier
        </button>
      </form>
    </section>
  );
}

export default AddPotion;
