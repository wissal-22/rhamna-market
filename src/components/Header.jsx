export default function Header({ totalProducts, visibleCount, favoritesCount }) {
  return (
    <header className="header">
      <div>
        <h1>RHAMNA MARKET</h1>
        <p>Terroir, artisanat et bureau à Benguerir</p>
      </div>
      <div className="header-badges">
        <span className="header-badge">Produits : {visibleCount} / {totalProducts}</span>
        <span className="header-badge">Favoris : {favoritesCount}</span>
      </div>
    </header>
  );
}