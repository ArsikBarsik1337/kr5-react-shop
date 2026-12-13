import ProductRating from '../components/ProductRating';
import { MAX_QUANTITY } from '../utils/cartUtils';
import { useShop } from '../context/ShopContext';
import { categories } from '../data/categories';
import { getDiscountedPrice } from '../utils/productUtils';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Stack,
  Typography
} from '@mui/material';

function ProductPage() {
  const { addToCart, favorites, toggleFavorite, cart } = useShop();
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });

        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товар.');
      }

      setIsLoading(false);
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
  return (
    <main className="app-main">
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Загрузка товара...</Typography>
      </Box>
    </main>
  );
}


  if (error) {
  return (
    <main className="app-main">
      <Stack spacing={2}>
        <Alert severity="error">Не удалось загрузить товар: {error}</Alert>

        <Button variant="contained" onClick={handleRetry}>
          Попробовать снова
        </Button>
      </Stack>
    </main>
  );
}


  if (!product) {
    return (
      <main className="app-main">
        <section className="product-page">
          <h2>Товар не найден</h2>
          <p>
            Проверьте адрес страницы или вернитесь в каталог.
          </p>

          <Link className="button-link" to="/catalog">
            Вернуться в каталог
          </Link>
        </section>
      </main>
    );
  }

  return (
  <main className="app-main">
    <Stack spacing={2}>
      <Button component={Link} to="/catalog" variant="text">
        ← Назад в каталог
      </Button>

      <Card sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '360px minmax(0, 1fr)' } }}>
        {product.image && (
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{ height: { xs: 240, md: '100%' }, objectFit: 'contain' }}
          />
        )}

        <CardContent>
          <Typography variant="h4" component="h2" gutterBottom>
            {product.title}
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 2, flexWrap: 'wrap' }}>
            {product.description}
          </Typography>

          <Stack direction="row" spacing={1} useFlexGap sx={{ mb: 2 }}>
            <Chip component={Link} clickable to={'/category/' + categories.find((item) => item.title === product.category).id} label={product.category} variant="outlined" />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
            {product.discountPercent > 0 && <Chip label={`−${product.discountPercent}%`} size="small" />}
          {product.isNew && <Chip label="Новинка" size="small" />}
          </Stack>

          <ProductRating value={product.rating} />

          <Typography variant="h5" component="p" sx={{ mb: 2 }}>
            {getDiscountedPrice(product).toLocaleString('ru-RU')} руб.
          </Typography>

          {product.discountPercent > 0 && <Typography component="s" color="text.secondary">{product.price.toLocaleString('ru-RU')} руб.</Typography>}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 2 }}>
          <Button variant="contained" onClick={() => addToCart(product)}
            disabled={!product.isAvailable || (cart.find((item) => item.id === product.id)?.quantity || 0) >= MAX_QUANTITY}>В корзину</Button>
          <Button variant="outlined" aria-pressed={favorites.includes(product.id)} onClick={() => toggleFavorite(product.id)}>
            {favorites.includes(product.id) ? 'В избранном' : 'В избранное'}
          </Button>
          <Button component={Link} to="/order" variant="outlined">
            Оставить заявку
          </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  </main>
);

}

export default ProductPage;
