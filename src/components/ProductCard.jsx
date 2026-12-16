import styles from "./ProductCard.module.css";

export default function ProductCard({
  product,
  isFavorite,
  isSelected,
  onSelectProduct,
  onToggleFavorite
}) {
  const stockStyle = {
    backgroundColor:
      product.stock > 5
        ? "#dcfce7"
        : product.stock > 0
        ? "#fef3c7"
        : "#fee2e2",

    color:
      product.stock > 5
        ? "#15803d"
        : product.stock > 0
        ? "#92400e"
        : "#b91c1c"
  };

  const favoriteStyle = {
    backgroundColor: isFavorite ? "#fee2e2" : "#f3f4f6",
    color: isFavorite ? "#dc2626" : "#374151"
  };

  return (
    <article
      className={`${styles.card} ${
        isSelected ? styles.selected : ""
      }`}
      onClick={() => onSelectProduct(product)}
    >
      <div className={styles.top}>
        <span className={styles.category}>
          {product.category}
        </span>

        <span className={styles.stock} style={stockStyle}>
          {product.stock === 0
            ? "Rupture"
            : product.stock <= 5
            ? `Stock faible (${product.stock})`
            : `En stock (${product.stock})`}
        </span>
      </div>

      <h3>{product.name}</h3>

      <p className={styles.origin}>
        📍 {product.origin}
      </p>

      <p className={styles.rating}>
        ⭐ {product.rating} / 5
      </p>

      <p className={styles.price}>
        {product.price} MAD
      </p>

      <div className={styles.actions}>
        <button
          className={styles.details}
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(product);
          }}
        >
          Voir détails
        </button>

        <button
          className={styles.favorite}
          style={favoriteStyle}
          aria-pressed={isFavorite}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(product.id);
          }}
        >
          {isFavorite ? "❤️ Retirer" : "♡ Favori"}
        </button>
      </div>
    </article>
  );
}