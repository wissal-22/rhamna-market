import "./styles/App.css";
// Version 1 : branche feat/header-socle (Header + Footer seulement)
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import { products } from "./data/products.js";

export default function App() {
  return (
    <div className="app">
      <Header totalProducts={products.length} visibleCount={products.length} favoritesCount={0} />
      <Footer totalCount={products.length} />
    </div>
  );
}