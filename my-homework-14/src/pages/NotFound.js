import { Link } from 'react-router-dom';

const NotFound = () => (
  <div style={{ textAlign: 'center', padding: '50px' }}>
    <h1>404 - Страница не найдена</h1>
    <Link to="/">Вернуться на главную</Link>
  </div>
);
export default NotFound;