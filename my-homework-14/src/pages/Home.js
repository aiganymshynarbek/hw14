import { Link } from 'react-router-dom';

const Home = () => (
  <div className="hero">
    <h1>Добро пожаловать в MyStore</h1>
    <p>Лучшие товары специально для тебя!</p>
    <Link to="/products" className="btn" style={{background: 'white', color: '#4f46e5'}}>
      Смотреть каталог
    </Link>
  </div>
);
export default Home;