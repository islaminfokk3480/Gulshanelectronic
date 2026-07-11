import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import LoadingScreen from './components/shared/LoadingScreen';
import { AdminFAB, WhatsAppFloat } from './components/shared/FloatingButtons';
import AdminLoginModal from './components/admin/AdminLoginModal';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import Categories from './pages/Categories';
import Brands from './pages/Brands';
import Offers from './pages/Offers';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

// Context
import { ThemeProvider } from './context/ThemeContext';
import { StoreProvider } from './context/StoreContext';
import { AdminProvider } from './context/AdminContext';

export default function App() {
  return (
    <ThemeProvider>
      <StoreProvider>
        <AdminProvider>
          <Router>
            {/* Loading Animation */}
            <LoadingScreen />

            {/* Layout Wrapper */}
            <div className="flex flex-col min-h-screen">
              <Navbar />

              {/* Main Content */}
              <div className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/brands" element={<Brands />} />
                  <Route path="/offers" element={<Offers />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </div>

              <Footer />
            </div>

            {/* Floating Action Elements */}
            <WhatsAppFloat />
            <AdminFAB />
            <AdminLoginModal />
          </Router>
        </AdminProvider>
      </StoreProvider>
    </ThemeProvider>
  );
}
