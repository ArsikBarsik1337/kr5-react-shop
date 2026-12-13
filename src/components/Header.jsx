import { useThemeMode } from '../theme/ThemeModeContext';
import { useShop } from '../context/ShopContext';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { NavLink } from 'react-router-dom';

function Header() {
  const { mode, toggleTheme } = useThemeMode();
  const { totals, favorites } = useShop();
  return (
    <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #0d121b, #171f2d 55%, #344760)' }}>
      <Toolbar sx={{ display: 'flex', gap: { xs: 1, md: 2 }, py: 1, flexWrap: 'wrap' }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="h6" component="h1">
            Магазин Жучков
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Диктофоны, микрофоны и детекторы
          </Typography>
        </Box>

        <Button
          component={NavLink}
          to="/"
          end
          color="inherit"
          variant="text"
        >
          Главная
        </Button>

        <Button
          component={NavLink}
          to="/catalog"
          color="inherit"
          variant="text"
        >
          Каталог
        </Button>

        <Button
          component={NavLink}
          to="/order"
          color="inherit"
          variant="text"
        >
          Заявка
        </Button>

        <Button component={NavLink} to="/favorites" color="inherit">
          Избранное ({favorites.length})
        </Button>

        <Button
          component={NavLink}
          to="/cart"
          color="inherit"
          variant="text"
          startIcon={
            <Badge badgeContent={totals.units} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
        <Button color="inherit" variant="outlined" onClick={toggleTheme}
          aria-label="Тёмная тема" aria-pressed={mode === 'dark'}>
          {mode === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
