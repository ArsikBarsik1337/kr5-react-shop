import { Alert, Box, Typography } from '@mui/material';
import ProductCard from './ProductCard';

function ProductList({ products, onAddToCart }) {
  if (products.length === 0) {
    return (
      <Alert severity="info">
        По выбранным условиям товары не найдены.
      </Alert>
    );
  }

  return (
    <Box component="section" aria-labelledby="products-title">
      <Typography id="products-title" variant="h5" component="h2" gutterBottom>
        Товары
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' },
          gap: 3
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </Box>
    </Box>
  );
}

export default ProductList;
