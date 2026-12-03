export const emptyOrder = { name: '', email: '', phone: '', topic: '', comment: '', agreement: false };

export function validateOrder(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = 'Укажите имя (минимум два символа).';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Введите e-mail в формате name@example.ru.';
  }
  const phone = values.phone.trim();
  if (!/^\+?[\d\s()-]+$/.test(phone) || !/^\d{10,15}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Укажите телефон из 10–15 цифр.';
  }
  if (!['order', 'question'].includes(values.topic)) errors.topic = 'Выберите тему заявки.';
  if (!values.agreement) errors.agreement = 'Подтвердите согласие.';
  return errors;
}
