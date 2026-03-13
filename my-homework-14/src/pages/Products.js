import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Products = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=12')
      .then(res => res.json())
      .then(data => {
        setItems(data.products);
        setLoading(false);
      });
  }, []);

  if (loading) return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p>Ищем лучшие предложения...</p>
    </div>
  );

  return (
    <div className="products-grid">
      {items.map(item => (
        <div key={item.id} className="product-card">
          <img src={item.thumbnail} alt={item.title} />
          <div className="product-info">
            <h3>{item.title}</h3>
            <p className="price">${item.price}</p>
            <Link to={`/products/${item.id}`} className="btn">Подробнее</Link>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;