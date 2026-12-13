import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Alert, Button, Checkbox, FormControlLabel, Pagination, Stack, Typography } from '@mui/material';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import ShopStatus from '../components/ShopStatus';
import NotFoundPage from './NotFoundPage';
import { getPreparedProducts } from '../utils/productUtils';
import { useShop } from '../context/ShopContext';
import { categories } from '../data/categories';

const PAGE_SIZE = 6;

function CatalogPage({ favoritesOnly = false }) {
  const { categoryId } = useParams();
  const navigate = useNavigate();
  const { products, isLoading, error, favorites, addToCart } = useShop();
  const [searchQuery, setSearchQuery] = useState('');
  const [favoriteCategory, setFavoriteCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [page, setPage] = useState(1);
  const category = categories.find((item) => item.id === categoryId);

  if (categoryId && !category) return <NotFoundPage />;
  if (isLoading || error) return <main className="app-main"><ShopStatus /></main>;

  const prepared = getPreparedProducts(products, searchQuery, favoritesOnly ? favoriteCategory : category ? category.title : 'all', sortType);
  const visibleProducts = prepared.filter((product) =>
    (!favoritesOnly || favorites.includes(product.id)) && (!onlyAvailable || product.isAvailable));
  const pageCount = Math.max(1, Math.ceil(visibleProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageProducts = visibleProducts.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const title = favoritesOnly ? 'Избранное' : category ? category.title : 'Каталог товаров';

  function handleCategoryChange(value) {
    setPage(1);
    if (favoritesOnly) {
      setFavoriteCategory(value);
      return;
    }
    const next = categories.find((item) => item.title === value);
    navigate(next ? '/category/' + next.id : '/catalog');
  }

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Typography variant="h4" component="h2">{title}</Typography>
        <Typography aria-live="polite">Найдено товаров — {visibleProducts.length}</Typography>
        {!favoritesOnly && (
          <Stack component="nav" direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }} aria-label="Категории товаров">
            <Button component={Link} to="/catalog" variant={!category ? 'contained' : 'outlined'}>Все товары</Button>
            {categories.map((item) => (
              <Button key={item.id} component={Link} to={'/category/' + item.id}
                variant={item.id === categoryId ? 'contained' : 'outlined'}>{item.title}</Button>
            ))}
          </Stack>
        )}
        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={favoritesOnly ? favoriteCategory : category ? category.title : 'all'}
          sortType={sortType}
          onSearchChange={(value) => { setSearchQuery(value); setPage(1); }}
          onCategoryChange={handleCategoryChange}
          onSortChange={(value) => { setSortType(value); setPage(1); }}
        />
        <FormControlLabel label="Только в наличии"
          control={<Checkbox checked={onlyAvailable} onChange={(event) => {
            setOnlyAvailable(event.target.checked);
            setPage(1);
          }} />} />
        {favoritesOnly && favorites.length === 0 && (
          <Alert severity="info">Нажмите «В избранное» на карточке товара, чтобы сохранить его здесь.</Alert>
        )}
        <ProductList products={pageProducts} onAddToCart={addToCart} />
        {pageCount > 1 && (
          <Pagination count={pageCount} page={currentPage} color="primary" size="small"
            aria-label="Страницы каталога"
            onChange={(event, value) => {
              setPage(value);
              document.querySelector('main h2')?.scrollIntoView({ block: 'start' });
            }} />
        )}
      </Stack>
    </main>
  );
}

export default CatalogPage;
