import { useEffect, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { getProducts } from '../api/productsApi';
import { ShopContext } from './ShopContext';
import { readStorage, writeStorage } from '../utils/storage';
import {
  MAX_QUANTITY, promoCodes, normalizeCart, normalizeFavorites, getCartLines, calculateTotals
} from '../utils/cartUtils';

const CART_KEY = 'kr5-react-shop-cart';
const FAVORITES_KEY = 'kr5-react-shop-favorites';
const PROMO_KEY = 'kr5-react-shop-promo';

function ShopProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);
  const [cart, setCart] = useState(() => normalizeCart(readStorage(CART_KEY, [])));
  const [favorites, setFavorites] = useState(() => normalizeFavorites(readStorage(FAVORITES_KEY, [])));
  const [promoCode, setPromoCode] = useState(() => {
    const code = readStorage(PROMO_KEY, '');
    return Object.hasOwn(promoCodes, code) ? code : '';
  });
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');
        const loaded = await getProducts({ signal: controller.signal });
        if (controller.signal.aborted) return;
        setProducts(loaded);
      } catch (err) {
        if (controller.signal.aborted) return;
        setError(err.message || 'Не удалось загрузить товары.');
      }
      setIsLoading(false);
    }

    loadProducts();
    return () => controller.abort();
  }, [reloadKey]);

  useEffect(() => writeStorage(CART_KEY, cart), [cart]);
  useEffect(() => writeStorage(FAVORITES_KEY, favorites), [favorites]);
  useEffect(() => writeStorage(PROMO_KEY, promoCode), [promoCode]);

  const lines = getCartLines(cart, products);
  const totals = calculateTotals(lines, promoCode);

  function addToCart(product) {
    if (!product.isAvailable) return;
    const existing = cart.find((item) => item.id === product.id);
    if (existing && existing.quantity >= MAX_QUANTITY) {
      setNotice('Можно добавить не более ' + MAX_QUANTITY + ' шт. одного товара.');
      return;
    }

    setCart((items) => {
      const item = items.find((entry) => entry.id === product.id);
      if (!item) return [...items, { id: product.id, quantity: 1 }];
      return items.map((entry) => entry.id === product.id
        ? { ...entry, quantity: Math.min(entry.quantity + 1, MAX_QUANTITY) } : entry);
    });
    setNotice('«' + product.title + '» добавлен в корзину.');
  }

  function changeQuantity(id, delta) {
    setCart((items) => items.map((item) => item.id === id
      ? { ...item, quantity: Math.min(item.quantity + delta, MAX_QUANTITY) } : item)
      .filter((item) => item.quantity > 0));
  }

  function removeFromCart(id) {
    setCart((items) => items.filter((item) => item.id !== id));
  }

  function clearCart() {
    setCart([]);
    setPromoCode('');
  }

  function toggleFavorite(id) {
    setFavorites((items) => items.includes(id)
      ? items.filter((item) => item !== id) : [...items, id]);
  }

  function applyPromoCode(value) {
    const code = value.trim().toUpperCase();
    if (!Object.hasOwn(promoCodes, code)) return 'Проверьте промокод.';
    if (!totals.units) return 'Сначала добавьте товары в корзину.';
    if (totals.itemsTotal < promoCodes[code].minTotal) {
      return 'Для WELCOME500 нужна сумма товаров после скидок от 3 000 руб.';
    }
    setPromoCode(code);
    return '';
  }

  function completeOrder(orderedLines) {
    setCart((items) => items.map((item) => {
      const ordered = orderedLines.find((line) => line.product.id === item.id);
      return { ...item, quantity: item.quantity - (ordered ? ordered.quantity : 0) };
    }).filter((item) => item.quantity > 0));
    setPromoCode('');
  }

  return (
    <ShopContext.Provider value={{
      products, isLoading, error, reloadProducts: () => setReloadKey((key) => key + 1),
      cart, lines, totals, favorites, promoCode, addToCart, changeQuantity,
      removeFromCart, clearCart, toggleFavorite, applyPromoCode,
      removePromoCode: () => setPromoCode(''), completeOrder
    }}>
      {children}
      <Snackbar open={Boolean(notice)} autoHideDuration={3500} onClose={() => setNotice('')}>
        <Alert severity="info" onClose={() => setNotice('')}>{notice}</Alert>
      </Snackbar>
    </ShopContext.Provider>
  );
}

export default ShopProvider;
