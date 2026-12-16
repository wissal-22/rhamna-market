import styles from "./ProductDetail.module.css";

function ProductDetail({ product, isFavorite, onToggleFavorite, onClose }) {
  // Ila ma kayn ta produit mselect, ma ntl3o walo
  if (product === null) {
    return null;
  }

  // Couleur d stock (style inline dynamique)
  let stockColor = "#16a34a"; // akhdar : stock > 5
  let stockText = "En stock";

  if (product.stock === 0) {
    stockColor = "#dc2626"; // 7mer : rupture
    stockText = "Rupture de stock";
  } else if (product.stock <= 5) {
    stockColor = "#d97706"; // orange : stock limité
    stockText = "Stock limité";
  }

  return (
    <section className={styles.detail}>
      <h2 className={styles.title}>{product.name}</h2>
      <p className={styles.category}>{product.category}</p>

      <p className={styles.description}>{product.description}</p>

      <ul className={styles.infos}>
        <li>Origine : {product.origin}</li>
        <li>Note : ⭐ {product.rating} / 5</li>
        <li>Prix : {product.price} MAD</li>
      </ul>

      <p style={{ color: stockColor, fontWeight: "bold" }}>
        {stockText} ({product.stock} disponible)
      </p>

      <div className={styles.actions}>
        <button
          className={styles.favBtn}
          onClick={() => onToggleFavorite(product.id)}
        >
          {isFavorite ? "♥ Retirer des favoris" : "♡ Ajouter aux favoris"}
        </button>

        <button className={styles.closeBtn} onClick={onClose}>
          Fermer
        </button>
      </div>
    </section>
  );
}

export default ProductDetail;