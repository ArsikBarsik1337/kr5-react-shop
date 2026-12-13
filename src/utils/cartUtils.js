import { getDiscountedPrice } from './productUtils';

export const MAX_QUANTITY = 10;

export const promoCodes = {
  BUGS10: { type: 'percent', value: 10, minTotal: 0 },
  WELCOME500: { type: 'fixed', value: 500, minTotal: 3000 }
};

export function normalizeCart(value) {
  if (!Array.isArray(value)) return [];

  return value.reduce((items, item) => {
    if (!item || !Number.isInteger(item.id) || !Number.isInteger(item.quantity)
      || item.quantity < 1 || items.some((existing) => existing.id === item.id)) {
      return items;
    }

    items.push({ id: item.id, quantity: Math.min(item.quantity, MAX_QUANTITY) });
    return items;
  }, []);
}

export function normalizeFavorites(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id) => Number.isInteger(id) && id > 0))];
}

export function getCartLines(cart, products) {
  return cart.flatMap((item) => {
    const product = products.find((entry) => entry.id === item.id);
    if (!product) return [];

    const unitPrice = getDiscountedPrice(product);
    return [{ product, quantity: item.quantity, unitPrice, lineTotal: unitPrice * item.quantity }];
  });
}

export function calculateTotals(lines, promoCode) {
  const units = lines.reduce((sum, line) => sum + line.quantity, 0);
  const oldTotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const itemsTotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const promo = promoCodes[promoCode];
  let promoDiscount = 0;

  if (promo && itemsTotal >= promo.minTotal) {
    promoDiscount = promo.type === 'percent'
      ? Math.round(itemsTotal * promo.value / 100)
      : Math.min(itemsTotal, promo.value);
  }

  return {
    units, oldTotal, itemsTotal,
    productDiscount: oldTotal - itemsTotal,
    promoDiscount,
    total: itemsTotal - promoDiscount
  };
}

export function formatPrice(value) {
  return value.toLocaleString('ru-RU') + ' руб.';
}
