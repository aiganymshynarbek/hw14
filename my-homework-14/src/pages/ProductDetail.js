import { useParams, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Товар не найден');
        return res.json();
      })
      .then(data => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => navigate('/404'));
  }, [id, navigate]);

  if (loading) return <h2> Загружаем детали товара...</h2>;

  // В блоке return после проверки loading:
return (
  <div className="detail-container">
    <button className="back-btn" onClick={() => navigate(-1)}>
      ← Назад в каталог
    </button>
    <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
      <img src={product.thumbnail} alt={product.title} 
           style={{ width: '300px', borderRadius: '15px' }} />
      <div style={{ flex: 1, minWidth: '300px' }}>
        <h1 style={{marginTop: 0}}>{product.title}</h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>{product.description}</p>
        <p className="price" style={{fontSize: '2rem'}}>${product.price}</p>
        <button className="btn" style={{width: '100%'}}>Купить сейчас</button>
      </div>
    </div>
  </div>
);
};

export default ProductDetail;