import React from "react";

const PRODUCTS = [
  { id: 1, name: "Snake Plant", category: "Air Purifying", price: 24.99, description: "A hardy, low-maintenance plant with upright leaves.", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700" },
  { id: 2, name: "Monstera Deliciosa", category: "Statement Plants", price: 39.99, description: "A tropical favorite with beautiful split leaves.", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=700" },
  { id: 3, name: "Peace Lily", category: "Flowering Plants", price: 29.99, description: "Elegant white blooms and rich green foliage.", image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?w=700" },
  { id: 4, name: "Aloe Vera", category: "Succulents", price: 18.5, description: "A sun-loving succulent with sculptural leaves.", image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=700" },
  { id: 5, name: "Golden Pothos", category: "Hanging Plants", price: 21.0, description: "Trailing vines that brighten shelves and corners.", image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=700" },
  { id: 6, name: "ZZ Plant", category: "Low Maintenance", price: 27.5, description: "Glossy leaves and exceptional drought tolerance.", image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=700" },
];

export default function ProductList({ onAddToCart = () => {} }) {
  return (
    <main className="products-section">
      <div className="section-heading">
        <p className="eyebrow">Find your new favorite</p>
        <h1>Shop our plants</h1>
        <p>Thoughtfully selected greenery for every room and every plant parent.</p>
      </div>
      <div className="product-grid">
        {PRODUCTS.map((product) => (
          <article className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} loading="lazy" />
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h2>{product.name}</h2>
              <p>{product.description}</p>
              <div className="product-footer">
                <strong>${product.price.toFixed(2)}</strong>
                <button className="primary-button small-button" onClick={() => onAddToCart(product)}>Add to Cart</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}

export { PRODUCTS };
