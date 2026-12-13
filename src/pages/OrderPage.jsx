import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Alert, Box, Button, Checkbox, CircularProgress, FormControlLabel,
  FormHelperText, Paper, Stack, Typography
} from '@mui/material';
import FormField from '../components/FormField';
import CartSummary from '../components/CartSummary';
import ShopStatus from '../components/ShopStatus';
import { validateOrderForm } from '../utils/formValidation';
import { readStorage, writeStorage } from '../utils/storage';
import { formatPrice } from '../utils/cartUtils';
import { useShop } from '../context/ShopContext';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = { name: '', email: '', phone: '', address: '', comment: '', agreement: false };

function loadDraft() {
  const saved = readStorage(ORDER_DRAFT_STORAGE_KEY, {});
  const draft = { ...initialFormData };
  for (const name of ['name', 'email', 'phone', 'address', 'comment']) {
    if (typeof saved?.[name] === 'string') draft[name] = saved[name];
  }
  return draft;
}

function OrderPage() {
  const { lines, totals, promoCode, completeOrder, isLoading, error } = useShop();
  const [formData, setFormData] = useState(loadDraft);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [result, setResult] = useState(null);
  const timer = useRef(null);
  const hasItems = lines.length > 0;
  const hasUnavailable = lines.some((line) => !line.product.isAvailable);
  const errors = validateOrderForm(formData, hasItems);

  useEffect(() => {
    const hasDraft = ['name', 'email', 'phone', 'address', 'comment'].some((name) => formData[name] !== '');
    writeStorage(ORDER_DRAFT_STORAGE_KEY, hasDraft ? { ...formData, agreement: false } : null);
  }, [formData]);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleFieldChange(event) {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
    setResult(null);
  }

  function cancelSubmit() {
    clearTimeout(timer.current);
    timer.current = null;
    setIsSending(false);
  }

  function clearDraft() {
    cancelSubmit();
    setFormData(initialFormData);
    setIsSubmitted(false);
    setResult(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isSending || timer.current !== null || hasUnavailable) return;
    setIsSubmitted(true);
    setResult(null);
    if (Object.keys(errors).length > 0) {
      document.getElementById('order-' + Object.keys(errors)[0])?.focus();
      return;
    }

    const order = {
      number: Date.now().toString(36).toUpperCase(),
      lines: lines.map((line) => ({ ...line })),
      totals: { ...totals },
      promoCode
    };
    setIsSending(true);
    timer.current = setTimeout(() => {
      timer.current = null;
      if (order.lines.length > 0) completeOrder(order.lines);
      setResult(order);
      setFormData(initialFormData);
      setIsSubmitted(false);
      setIsSending(false);
    }, 1200);
  }

  if (isLoading || error) return <main className="app-main"><ShopStatus /></main>;

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Typography variant="h4" component="h2">{hasItems ? 'Оформление заказа' : 'Заявка на консультацию'}</Typography>
        <Typography color="text.secondary">
          Это учебная форма с имитацией отправки. Используйте вымышленные контакты.
        </Typography>
        {result && (
          <Alert severity="success" role="status">
            Демонстрационная заявка №{result.number} оформлена.
            {result.lines.length > 0 && ' Товаров — ' + result.totals.units + ', сумма — ' + formatPrice(result.totals.total) + '.'}
          </Alert>
        )}
        <Box className="checkout-layout">
          <Paper component="form" onSubmit={handleSubmit} noValidate aria-busy={isSending}
            sx={{ p: { xs: 2, sm: 3 }, minWidth: 0 }}>
            <Box component="fieldset" disabled={isSending} sx={{ border: 0, p: 0, m: 0, minWidth: 0, display: 'grid', gap: 2 }}>
              <FormField label="Имя" name="name" value={formData.name}
                error={isSubmitted ? errors.name : ''} onChange={handleFieldChange} />
              <FormField label="E-mail" name="email" type="email" value={formData.email}
                error={isSubmitted ? errors.email : ''} onChange={handleFieldChange} />
              <FormField label="Телефон" name="phone" type="tel" value={formData.phone}
                placeholder="+7 (900) 000-00-00"
                error={isSubmitted ? errors.phone : ''} onChange={handleFieldChange} />
              {hasItems && <FormField label="Адрес доставки" name="address" value={formData.address}
                error={isSubmitted ? errors.address : ''} onChange={handleFieldChange} />}
              <FormField label="Комментарий" name="comment" as="textarea" value={formData.comment}
                error={isSubmitted ? errors.comment : ''} onChange={handleFieldChange} />
              <Box>
                <FormControlLabel label="Согласен на обработку данных"
                  control={<Checkbox id="order-agreement" checked={formData.agreement}
                    slotProps={{ input: { 'aria-describedby': 'agreement-error', 'aria-invalid': Boolean(isSubmitted && errors.agreement) } }}
                    onChange={(event) => setFormData((previous) => ({ ...previous, agreement: event.target.checked }))} />} />
                {isSubmitted && errors.agreement && <FormHelperText id="agreement-error" error>{errors.agreement}</FormHelperText>}
              </Box>
              {hasUnavailable && <Alert severity="warning">Удалите отсутствующие товары из корзины перед оформлением.</Alert>}
              <Button type="submit" variant="contained" disabled={hasUnavailable}>Отправить заявку</Button>
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2 }}>
              {isSending && <Button onClick={cancelSubmit}>Отменить отправку</Button>}
              <Button onClick={clearDraft} variant="outlined">Очистить черновик</Button>
            </Stack>
            {isSending && <Stack direction="row" spacing={1} sx={{ mt: 2 }} role="status">
              <CircularProgress size={20} /> <Typography>Отправляем заявку…</Typography>
            </Stack>}
          </Paper>
          <Stack spacing={2}>
            {hasItems ? (
              <>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6" component="h2">Состав заказа</Typography>
                  <Box component="ul" sx={{ pl: 2 }}>
                    {lines.map((line) => <li key={line.product.id}>{line.product.title} × {line.quantity}</li>)}
                  </Box>
                </Paper>
                <CartSummary totals={totals} promoCode={promoCode} />
                <Button component={Link} to="/cart">Изменить корзину</Button>
              </>
            ) : <Alert severity="info">Корзина пуста. Можно оставить заявку на консультацию.</Alert>}
          </Stack>
        </Box>
      </Stack>
    </main>
  );
}

export default OrderPage;
