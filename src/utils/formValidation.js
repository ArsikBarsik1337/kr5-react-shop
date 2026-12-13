export function validateOrderForm(formData, hasItems = false) {
  const errors = {};
  const name = formData.name.trim();
  const email = formData.email.trim();
  const phone = formData.phone.trim();
  const comment = formData.comment.trim();

  if (name.length < 2 || !/^[A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё\s'’-]+$/.test(name)) {
    errors.name = 'Введите имя из букв, не короче 2 символов.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Введите корректный e-mail.';
  }

  if (!/^(?:\+7|7|8)\s*(?:\(\d{3}\)|\d{3})[\s-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}$/.test(phone)) {
    errors.phone = 'Введите телефон в формате +7 (900) 000-00-00.';
  }

  if (hasItems && formData.address.trim().length < 5) {
    errors.address = 'Укажите адрес доставки не короче 5 символов.';
  }

  if (comment.length > 0 && comment.length < 10) {
    errors.comment = 'Комментарий должен содержать не менее 10 символов или быть пустым.';
  }

  if (comment.length > 500) errors.comment = 'Не более 500 символов.';
  if (!formData.agreement) errors.agreement = 'Подтвердите согласие на обработку данных.';

  return errors;
}
