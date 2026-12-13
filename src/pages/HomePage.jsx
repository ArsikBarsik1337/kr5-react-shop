import { categories } from '../data/categories';
import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <Paper elevation={2} className="shop-banner">
        <Box sx={{ display: 'grid', gap: 2 }}>
          <Typography variant="h4" component="h2">
            Магазин Жучков
          </Typography>

          <Typography color="text.secondary">
            Диктофоны для заметок и интервью, беспроводные микрофоны, радиоприёмники и детекторы радиосигналов.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={Link} to="/catalog" variant="contained">
              Перейти в каталог
            </Button>

            <Button component={Link} to="/order" variant="outlined">
              Оставить заявку
            </Button>
          </Stack>
        </Box>
        <img src={import.meta.env.BASE_URL + 'images/banner.webp'} alt="" width="679" height="452" />
      </Paper>
      <Stack component="nav" aria-label="Категории товаров" direction="row" spacing={1} useFlexGap sx={{ mt: 3, flexWrap: 'wrap' }}>
        {categories.map((category) => <Button key={category.id} component={Link} to={'/category/' + category.id} variant="outlined">{category.title}</Button>)}
      </Stack>
    </main>
  );
}

export default HomePage;
