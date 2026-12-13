import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Box, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { useShop } from '../context/ShopContext';
import ShopStatus from '../components/ShopStatus';
import CartSummary from '../components/CartSummary';
import { formatPrice, MAX_QUANTITY } from '../utils/cartUtils';

function CartPage() {
  const {
    isLoading, error, lines, totals, promoCode, changeQuantity,
    removeFromCart, clearCart, applyPromoCode, removePromoCode
  } = useShop();
  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoError, setPromoError] = useState('');
  const hasUnavailable = lines.some((line) => !line.product.isAvailable);

  function handlePromoSubmit(event) {
    event.preventDefault();
    setPromoError(applyPromoCode(promoInput));
  }

  if (isLoading || error) return <main className="app-main"><ShopStatus /></main>;

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Typography variant="h4" component="h2">Корзина</Typography>
        {lines.length === 0 ? (
          <>
            <Alert severity="info">В корзине пока ничего нет.</Alert>
            <Button component={Link} to="/catalog">Перейти в каталог</Button>
          </>
        ) : (
          <Box className="checkout-layout">
            <Stack spacing={2}>
              {lines.map(({ product, quantity, unitPrice, lineTotal }) => (
                <Paper key={product.id} className="cart-line" variant="outlined">
                  <img src={product.image} alt="" width="120" height="120" />
                  <Box sx={{ minWidth: 0 }}>
                    <Typography component={Link} to={'/catalog/' + product.id} variant="h6">
                      {product.title}
                    </Typography>
                    <Typography>{formatPrice(unitPrice)} за шт.</Typography>
                    {!product.isAvailable && <Alert severity="warning">Сейчас нет в наличии. Удалите позицию перед заказом.</Alert>}
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                      <Button aria-label={'Уменьшить количество ' + product.title}
                        onClick={() => changeQuantity(product.id, -1)}>−</Button>
                      <Typography aria-live="polite">{quantity}</Typography>
                      <Button aria-label={'Увеличить количество ' + product.title}
                        disabled={quantity >= MAX_QUANTITY || !product.isAvailable}
                        onClick={() => changeQuantity(product.id, 1)}>+</Button>
                    </Stack>
                  </Box>
                  <Stack spacing={1}>
                    <Typography fontWeight={700}>{formatPrice(lineTotal)}</Typography>
                    <Button color="error" onClick={() => removeFromCart(product.id)}
                      aria-label={'Удалить ' + product.title}>Удалить</Button>
                  </Stack>
                </Paper>
              ))}
              <Button color="error" onClick={clearCart}>Очистить корзину</Button>
            </Stack>
            <Stack spacing={2}>
              <CartSummary totals={totals} promoCode={promoCode} />
              <Paper component="form" onSubmit={handlePromoSubmit} sx={{ p: 2, display: 'grid', gap: 2 }} noValidate>
                <TextField label="Промокод" value={promoInput}
                  onChange={(event) => { setPromoInput(event.target.value); setPromoError(''); }}
                  error={Boolean(promoError)} helperText={promoError || 'BUGS10 — 10%, WELCOME500 — 500 руб. от 3 000 руб.'}
                  slotProps={{ htmlInput: { maxLength: 20 } }} />
                <Button type="submit" variant="outlined">Применить промокод</Button>
                {promoCode && <Button onClick={() => { removePromoCode(); setPromoInput(''); setPromoError(''); }}>Убрать промокод</Button>}
              </Paper>
              <Button component={hasUnavailable ? 'button' : Link}
                to={hasUnavailable ? undefined : '/order'} disabled={hasUnavailable} variant="contained">
                Оформить заказ
              </Button>
            </Stack>
          </Box>
        )}
      </Stack>
    </main>
  );
}

export default CartPage;
