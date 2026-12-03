import { Link, NavLink } from 'react-router-dom';

export default function Header({ count }) {
  return (
    <header className="site-header">
      <div className="header-inner shell">
        <Link className="brand" to="/">Дом рядом</Link>
        <nav className="site-nav" aria-label="Основная навигация">
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/cart">Корзина ({count})</NavLink>
          <NavLink to="/order">Заявка</NavLink>
        </nav>
      </div>
    </header>
  );
}
