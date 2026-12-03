import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="stack">
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь к покупкам.</p>
      <p><Link className="button" to="/catalog">Открыть каталог</Link></p>
    </div>
  );
}
