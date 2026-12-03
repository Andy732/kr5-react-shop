import { useEffect, useRef, useState } from 'react';
import { Alert, Button } from '@mui/material';
import { Link } from 'react-router-dom';
import CatalogStatus from '../components/CatalogStatus';
import FormField from '../components/FormField';
import { emptyOrder, validateOrder } from '../utils/formValidation';
import { formatPrice, readStorage, saveStorage } from '../utils/shop';

const draftKey = 'dom-ryadom-kr5-order';

function readDraft() {
  const saved = readStorage(draftKey, {});
  const draft = { ...emptyOrder };
  for (const [key, value] of Object.entries(draft)) {
    if (typeof value === 'string' && typeof saved[key] === 'string') draft[key] = saved[key];
  }
  return draft;
}

export default function OrderPage({ cart, status, onRetry }) {
  const [values, setValues] = useState(readDraft);
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState('');
  const form = useRef(null);
  const errors = submitted ? validateOrder(values) : {};

  useEffect(() => {
    const { name, email, phone, topic, comment } = values;
    saveStorage(draftKey, { name, email, phone, topic, comment });
  }, [values]);

  function change(event) {
    const { name, value, checked, type } = event.target;
    setSuccess('');
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
  }

  function field(name) {
    return {
      id: name, name, value: values[name], onChange: change,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `error-${name}` : undefined,
    };
  }

  function submit(event) {
    event.preventDefault();
    const [firstError] = Object.keys(validateOrder(values));
    if (firstError) {
      setSubmitted(true);
      form.current.elements.namedItem(firstError)?.focus();
      return;
    }
    setSuccess(`Заявка оформлена. Спасибо, ${values.name.trim()}!`);
    setValues(emptyOrder);
    setSubmitted(false);
  }

  return (
    <>
      <h1>Заявка</h1>
      <div className="checkout">
        <form className="panel order-form stack" ref={form} onSubmit={submit} noValidate>
          <FormField label="Имя" name="name" error={errors.name}>
            <input {...field('name')} autoComplete="name" maxLength={80} required />
          </FormField>
          <FormField label="E-mail" name="email" error={errors.email}>
            <input {...field('email')} type="email" autoComplete="email" maxLength={150} required />
          </FormField>
          <FormField label="Телефон" name="phone" error={errors.phone}>
            <input {...field('phone')} type="tel" autoComplete="tel" maxLength={32} required />
          </FormField>
          <FormField label="Тема заявки" name="topic" error={errors.topic}>
            <select {...field('topic')} required>
              <option value="">Выберите тему</option><option value="order">Заказ</option>
              <option value="question">Вопрос о товаре</option>
            </select>
          </FormField>
          <FormField label="Комментарий (необязательно)" name="comment">
            <textarea {...field('comment')} maxLength={400} />
          </FormField>
          <div className="field">
            <div className="check-line">
              <input {...field('agreement')} value="yes" type="checkbox" checked={values.agreement} required />
              <label htmlFor="agreement">Согласен на обработку данных в учебной форме</label>
            </div>
            {errors.agreement && <small id="error-agreement" className="field-error">{errors.agreement}</small>}
          </div>
          <p className="muted">Демонстрационная форма. Данные не отправляются на сервер.</p>
          <Button type="submit" variant="contained" disableElevation>Оформить заявку</Button>
          {Object.keys(errors).length > 0 && <Alert severity="error">Проверьте выделенные поля.</Alert>}
          {success && <Alert severity="success" role="status">{success}</Alert>}
        </form>
        <aside className="panel stack" aria-label="Состав заявки">
          <h2>Состав заявки</h2>
          <CatalogStatus status={status} onRetry={onRetry} />
          {status === 'ready' && (
            cart.items.length ? (
              <>
                {cart.items.map(({ product, quantity, subtotal }) => (
                  <p className="summary-line" key={product.id}>
                    <span>{product.title} × {quantity}</span><strong>{formatPrice(subtotal)}</strong>
                  </p>
                ))}
                {cart.discount > 0 && <p>Скидка: {formatPrice(cart.discount)}</p>}
                <p className="price">Итого: {formatPrice(cart.total)}</p>
              </>
            ) : <><p className="muted">Корзина пуста. Можно оставить вопрос о товаре.</p><Link to="/catalog">Перейти в каталог</Link></>
          )}
        </aside>
      </div>
    </>
  );
}
