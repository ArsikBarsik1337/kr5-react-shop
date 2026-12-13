const PRODUCTS_URL = import.meta.env.BASE_URL + 'products.json';

async function requestJson(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`Ошибка HTTP: ${response.status}`);
  }

  return response.json();
}

export async function getProducts(options = {}) {
  const products = await requestJson(PRODUCTS_URL, options);
  if (!Array.isArray(products) || !products.every((product) =>
    product && Number.isInteger(product.id) && typeof product.title === 'string'
    && typeof product.category === 'string' && Number.isFinite(product.price)
    && product.price >= 0 && typeof product.isAvailable === 'boolean'
    && (product.rating === undefined || (Number.isFinite(product.rating)
      && product.rating >= 0 && product.rating <= 5)))) {
    throw new Error('Неверный формат каталога.');
  }
  return products.map((product) => ({
    ...product,
    image: product.image?.startsWith('/images/')
      ? import.meta.env.BASE_URL + product.image.slice(1)
      : product.image
  }));
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options);
  const numericProductId = Number(productId);

  return products.find((product) => product.id === numericProductId) || null;
}
