import { useRef, useState } from "react";
import Header from "./components/Header.jsx";
import SearchFilterBar from "./components/SearchFilterBar.jsx";
import ProductList from "./components/ProductList.jsx";
import ProductDetail from "./components/ProductDetail.jsx";
import Footer from "./components/Footer.jsx";
import { products } from "./data/products.js";
import "./styles/App.css";

const categories = ["Toutes", ...new Set(products.map((p) => p.category))];

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const dialogRef = useRef(null);

  const query = normalize(searchTerm.trim());
  const visibleProducts = products.filter((product) => {
    const matchesSearch = [product.name, product.description, product.origin]
      .some((field) => normalize(field ?? "").includes(query));
    return matchesSearch &&
      (selectedCategory === "Toutes" || selectedCategory === product.category) &&
      (!onlyAvailable || product.stock > 0) &&
      (!onlyFavorites || favorites.includes(product.id));
  });

  function toggleFavorite(id) {
    setFavorites((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]
    );
  }

  function resetFilters() {
    setSearchTerm("");
    setSelectedCategory("Toutes");
    setOnlyAvailable(false);
    setOnlyFavorites(false);
  }

  function showDetails(product) {
    setSelectedProduct(product);
    dialogRef.current.showModal();
  }

  return (
    <div className="app">
      <Header
        totalProducts={products.length}
        visibleCount={visibleProducts.length}
        favoritesCount={favorites.length}
      />

      <main>
        <SearchFilterBar
          categories={categories}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onlyAvailable={onlyAvailable}
          onToggleAvailable={setOnlyAvailable}
          onlyFavorites={onlyFavorites}
          onToggleFavorites={setOnlyFavorites}
          onResetFilters={resetFilters}
        />

        <section aria-label="Catalogue" style={{ marginBlock: "1.5rem" }}>
          <ProductList
            products={visibleProducts}
            favorites={favorites}
            selectedProductId={selectedProduct?.id}
            onSelectProduct={showDetails}
            onToggleFavorite={toggleFavorite}
            onResetFilters={resetFilters}
          />
        </section>

        <dialog
          ref={dialogRef}
          aria-label={selectedProduct?.name ?? "Fiche produit"}
          onClose={() => setSelectedProduct(null)}
          style={{
            width: "min(92vw, 32rem)",
            padding: 0,
            border: 0,
            background: "transparent"
          }}
        >
          <ProductDetail
            product={selectedProduct}
            isFavorite={favorites.includes(selectedProduct?.id)}
            onToggleFavorite={toggleFavorite}
            onClose={() => dialogRef.current.close()}
          />
        </dialog>
      </main>

      <Footer totalCount={products.length} />
    </div>
  );
}
