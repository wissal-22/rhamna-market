import ProductCard from "./ProductCard";
import styles from "./ProductCard.module.css";

export default function ProductList({
  products,
  favorites,
  selectedProductId,
  onSelectProduct,
  onToggleFavorite,
  onResetFilters
}) {
  if (products.length === 0) {
    return (
      <div className={styles.empty}>
        <h3>Aucun produit trouvé</h3>
        <p>Essayez de modifier vos filtres.</p>

        <button onClick={onResetFilters}>
          Réinitialiser
        </button>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          isSelected={selectedProductId === product.id}
          onSelectProduct={onSelectProduct}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}