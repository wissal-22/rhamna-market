
function SearchFilterBar({
  categories,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onlyAvailable,
  onToggleAvailable,
  onlyFavorites,
  onToggleFavorites,
  onResetFilters
}) {
  return (
    <section className="filters-bar">

      {/* Barre de recherche */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* Boutons des catégories */}
      <div className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            style={{
              backgroundColor:
                selectedCategory === cat ? "#0d9488" : "#e5e7eb",
              color:
                selectedCategory === cat ? "#ffffff" : "#333333",
              padding: "10px 18px",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
              fontWeight: "bold",
              margin: "5px"
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtres supplémentaires */}
      <div className="filter-options">

        <label>
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => onToggleAvailable(e.target.checked)}
          />
          En stock uniquement
        </label>

        <label>
          <input
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => onToggleFavorites(e.target.checked)}
          />
          Favoris uniquement
        </label>

      </div>

      {/* Réinitialisation */}
      <button
        className="reset-button"
        onClick={onResetFilters}
      >
        Réinitialiser
      </button>

    </section>
  );
}

export default SearchFilterBar;
