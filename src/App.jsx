
import { useSelector } from 'react-redux';
import AddPotion from './components/AddPotion';
import DashboardHead from './components/DashboardHead';
import Header from './components/Header';
import PotionCard from './components/PotionCard';
import PotionFilter from './components/PotionFilter';
import ResetPotion from './components/ResetPotion';

function App() {
  const { potions, categoryFilter, searchTerm, priceOrder, ingredients, resetVersion } =
    useSelector((state) => state);

  const visiblePotions = potions
    .filter((potion) => categoryFilter === 'all' || potion.category === categoryFilter)
    .filter((potion) => potion.name.toLocaleLowerCase('fr').includes(searchTerm.trim().toLocaleLowerCase('fr')))
    .sort((first, second) => {
      if (priceOrder === 'asc') return first.price - second.price;
      if (priceOrder === 'desc') return second.price - first.price;
      return 0;
    });

  return (
    <div className="app-shell">
      <Header />
      <main className="workshop">
        <section className="welcome">
          <div>
            <span className="eyebrow"><span className="welcome-star">✦</span> CARNET D’APPRENTI · JOUR 07</span>
            <h1>Votre atelier <em>magique</em></h1>
            <p>Chaque potion raconte une histoire. À vous d’écrire la suite.</p>
          </div>
          <div className="welcome-seal" aria-hidden="true">
            <span>✦</span>
            <small>ASTRÉA<br />EST. 1427</small>
          </div>
        </section>

        <DashboardHead />

        <div className="content-grid">
          <aside className="sidebar">
            <AddPotion key={resetVersion} />
            <section className="panel ingredients-panel">
              <div className="panel-heading compact-heading">
                <div>
                  <span className="eyebrow">RÉSERVES DE L’ATELIER</span>
                  <h2>Ingrédients</h2>
                </div>
                <span className="ingredient-count">{ingredients.length} types</span>
              </div>
              <ul className="ingredient-list">
                {ingredients.map((ingredient) => (
                  <li key={ingredient.id}>
                    <span className="ingredient-sparkle" aria-hidden="true">✧</span>
                    <span>{ingredient.name}</span>
                    <strong>×{ingredient.quantity}</strong>
                  </li>
                ))}
              </ul>
              <p className="inventory-note"><span aria-hidden="true">✦</span> Inventaire complet et prêt à l’emploi</p>
            </section>
          </aside>

          <section className="collection">
            <div className="collection-heading">
              <div>
                <span className="eyebrow">VOTRE COLLECTION</span>
                <h2>Les potions <span>de l’atelier</span></h2>
              </div>
              <span className="potion-count">{potions.length} <small>{potions.length > 1 ? 'POTIONS' : 'POTION'}</small></span>
            </div>
            <PotionFilter />
            {visiblePotions.length > 0 ? (
              <div className="potion-grid">
                {visiblePotions.map((potion) => <PotionCard key={potion.id} potion={potion} />)}
              </div>
            ) : (
              <div className="empty-state">
                <span aria-hidden="true">✧</span>
                <h3>Aucune potion trouvée</h3>
                <p>Essayez un autre filtre ou créez une nouvelle potion.</p>
              </div>
            )}
          </section>
        </div>

        <ResetPotion />
        <footer className="page-footer">
          <span>ASTRÉA <span aria-hidden="true">✦</span> ATELIER D’ALCHIMIE</span>
          <span>Fabriqué avec un soupçon de magie</span>
        </footer>
      </main>
    </div>
  );
}
export default App;