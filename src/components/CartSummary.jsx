import { Divider, Paper, Stack, Typography } from '@mui/material';
import { formatPrice } from '../utils/cartUtils';

function CartSummary({ totals, promoCode }) {
  return (
    <Paper variant="outlined" sx={{ p: 2, minWidth: 0 }}>
      <Stack spacing={1} aria-live="polite">
        <Typography variant="h6" component="h2">Сумма заказа</Typography>
        <Typography>Товаров — {totals.units} шт.</Typography>
        <Typography>Без скидок — {formatPrice(totals.oldTotal)}</Typography>
        <Typography>Скидки на товары — {formatPrice(totals.productDiscount)}</Typography>
        {promoCode && (
          <Typography>
            Промокод {promoCode} — {totals.promoDiscount > 0
              ? '−' + formatPrice(totals.promoDiscount) : 'не действует при текущей сумме'}
          </Typography>
        )}
        <Divider />
        <Typography variant="h6" component="p" data-testid="cart-total">
          Итого — {formatPrice(totals.total)}
        </Typography>
      </Stack>
    </Paper>
  );
}

export default CartSummary;
