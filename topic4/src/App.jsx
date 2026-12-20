import './App.css';
import { useState } from 'react';

function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Hevir", price: 130, inStock: true },
    { id: 2, name: "Oud", price: 180, inStock: true },
    { id: 3, name: "Rose", price: 150, inStock: true }
  ]);

  return (
    <div className="container">
      <h1 className="brand-title">Elvo Parfum</h1>

      {products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <h2 className="product-name">{product.name}</h2>
              <p className="product-price">{product.price} MAD</p>

              {product.inStock ? (
                <span className="badge in-stock">In stock</span>
              ) : (
                <span className="badge out-of-stock">Out of stock</span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-message">No product available</p>
      )}
    </div>
  );
}

export default App;
