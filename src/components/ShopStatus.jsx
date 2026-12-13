import { Alert, Button, CircularProgress, Stack, Typography } from '@mui/material';
import { useShop } from '../context/ShopContext';

function ShopStatus() {
  const { isLoading, error, reloadProducts } = useShop();

  return (
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }} aria-live="polite">
      {isLoading ? (
        <>
          <CircularProgress aria-label="Загрузка товаров" />
          <Typography>Загрузка товаров…</Typography>
        </>
      ) : (
        <>
          <Alert severity="error">{error}</Alert>
          <Button variant="contained" onClick={reloadProducts}>Попробовать снова</Button>
        </>
      )}
    </Stack>
  );
}

export default ShopStatus;
