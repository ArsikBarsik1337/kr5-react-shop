import ProductRating from '../components/ProductRating';
import { MAX_QUANTITY } from '../utils/cartUtils';
import { useShop } from '../context/ShopContext';
import { categories } from '../data/categories';
import { getDiscountedPrice } from '../utils/productUtils';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';

function ProductCard({ product, onAddToCart }) {
  const { favorites, toggleFavorite, cart } = useShop();
  const quantity = cart.find((item) => item.id === product.id)?.quantity || 0;
  const category = categories.find((item) => item.title === product.category);
  const formattedPrice = `${getDiscountedPrice(product).toLocaleString('ru-RU')} руб.`;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {product.image && (
        <CardMedia
          component="img"
          height="180"
          sx={{ objectFit: 'contain' }}
          image={product.image}
          alt={product.title}
        />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          {product.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.description}
        </Typography>

        <ProductRating value={product.rating} />

        <Typography variant="h6" component="p" sx={{ mb: 1 }}>
          {formattedPrice}
        </Typography>

        {product.discountPercent > 0 && <Typography component="s" color="text.secondary">{product.price.toLocaleString('ru-RU')} руб.</Typography>}

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Chip component={Link} to={'/category/' + category.id} clickable label={product.category} size="small" variant="outlined" />

          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />

          {product.discountPercent > 0 && <Chip label={`−${product.discountPercent}%`} size="small" />}
          {product.isNew && <Chip label="Новинка" size="small" />}
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to={`/catalog/${product.id}`}
            size="small"
            variant="outlined"
          >
            Подробнее
          </Button>

          <Button
            size="small"
            variant="contained"
            disabled={!product.isAvailable || quantity >= MAX_QUANTITY}
            onClick={() => onAddToCart(product)}
          >
            {product.isAvailable ? (quantity > 0 ? 'В корзине — ' + quantity : 'Добавить') : 'Недоступно'}
          </Button>
          <Button size="small" aria-pressed={favorites.includes(product.id)}
            onClick={() => toggleFavorite(product.id)}>
            {favorites.includes(product.id) ? 'В избранном' : 'В избранное'}
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
