import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import ShopProvider from './context/ShopProvider';
import Header from './components/Header';
import Footer from './components/Footer';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import OrderPage from './pages/OrderPage';
import ProductPage from './pages/ProductPage';

function App() {
  const location = useLocation();
  return (
    <ShopProvider>
      <div className="app">
        <Header />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage key={location.pathname} />} />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/category/:categoryId" element={<CatalogPage key={location.pathname} />} />
          <Route path="/favorites" element={<CatalogPage key={location.pathname} favoritesOnly />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </div>
    </ShopProvider>
  );
}

export default App;
