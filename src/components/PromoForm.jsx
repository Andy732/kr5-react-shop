import { useState } from 'react';
import { PROMO_CODE } from '../utils/shop';

export default function PromoForm({ promo, onPromo }) {
  const [code, setCode] = useState(promo === PROMO_CODE ? promo : '');
  const [error, setError] = useState(false);

  function submit(event) {
    event.preventDefault();
    const found = code.trim().toUpperCase() === PROMO_CODE;
    setError(!found);
    if (found) onPromo(PROMO_CODE);
  }

  function remove() {
    onPromo('');
    setCode('');
    setError(false);
  }

  return (
    <form className="stack" onSubmit={submit}>
      <div className="field">
        <label htmlFor="promo-code">Промокод</label>
        <input id="promo-code" value={code} maxLength={24} aria-describedby="promo-status"
          aria-invalid={error} onChange={(event) => { setCode(event.target.value); setError(false); }} />
      </div>
      <div className="quantity">
        <button className="button secondary" type="submit">Применить</button>
        {promo === PROMO_CODE && <button className="button secondary" type="button" onClick={remove}>Убрать скидку</button>}
      </div>
      <p id="promo-status" role="status" className={error ? 'field-error' : 'muted'}>
        {error ? 'Промокод не найден.' : promo === PROMO_CODE ? 'Скидка 10% применена.' : `Промокод для проверки: ${PROMO_CODE}`}
      </p>
    </form>
  );
}
