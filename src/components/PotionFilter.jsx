import { useDispatch, useSelector } from 'react-redux';
import {
  setCategoryFilter,
  setPriceOrder,
  setSearchTerm,
} from '../Redux/Actions';

const categories = [
  { value: 'all', label: 'Toutes', icon: '✦' },
  { value: 'soin', label: 'Soin', icon: '＋' },
  { value: 'magie', label: 'Magie', icon: '✧' },
  { value: 'protection', label: 'Protection', icon: '◇' },
];

function PotionFilter() {
  const dispatch = useDispatch();
  const { categoryFilter, searchTerm, priceOrder } = useSelector((state) => state);

  return (
    <div className="filter-toolbar">
      <div className="category-filters" aria-label="Filtrer par catégorie">
        {categories.map((category) => (
          <button
            className={`filter-chip ${categoryFilter === category.value ? 'active' : ''}`}
            key={category.value}
            type="button"
            aria-pressed={categoryFilter === category.value}
            onClick={() => dispatch(setCategoryFilter(category.value))}
          >
            <span aria-hidden="true">{category.icon}</span>
            {category.label}
          </button>
        ))}
      </div>
      <div className="filter-tools">
        <label className="search-field">
          <span className="sr-only">Rechercher une potion par nom</span>
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Rechercher une potion..."
            value={searchTerm}
            onChange={(event) => dispatch(setSearchTerm(event.target.value))}
          />
        </label>
        <label className="sort-field">
          <span className="sr-only">Trier les potions par prix</span>
          <span aria-hidden="true">↕</span>
          <select
            value={priceOrder}
            onChange={(event) => dispatch(setPriceOrder(event.target.value))}
          >
            <option value="default">Prix : défaut</option>
            <option value="asc">Prix : croissant</option>
            <option value="desc">Prix : décroissant</option>
          </select>
        </label>
      </div>
    </div>
  );
}

export default PotionFilter;
