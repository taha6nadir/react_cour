import { useSelector } from 'react-redux';

function DashboardHead() {
  const potions = useSelector((state) => state.potions);
  const favorites = potions.filter((potion) => potion.favorite).length;
  const totalValue = potions.reduce((total, potion) => total + potion.price, 0);
  const legendary = potions.filter(
    (potion) => potion.rarity === 'legendaire'
  ).length;

  const stats = [
    { label: 'Potions favorites', value: favorites, icon: '♡', tone: 'rose' },
    {
      label: 'Valeur de l’atelier',
      value: `${totalValue.toLocaleString('fr-FR')} PO`,
      icon: '◈',
      tone: 'gold',
    },
    { label: 'Pièces d’or', value: totalValue.toLocaleString('fr-FR'), icon: '◉', tone: 'green' },
    { label: 'Légendaires', value: legendary, icon: '✧', tone: 'violet' },
  ];

  return (
    <section className="stats-grid" aria-label="Résumé de l’atelier">
      {stats.map((stat) => (
        <article className="stat-card" key={stat.label}>
          <span className={`stat-icon ${stat.tone}`} aria-hidden="true">{stat.icon}</span>
          <div>
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
          </div>
        </article>
      ))}
    </section>
  );
}

export default DashboardHead;
