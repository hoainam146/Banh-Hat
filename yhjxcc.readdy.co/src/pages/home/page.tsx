import { useState, useEffect } from 'react';
import { useCart } from '../../contexts/CartContext';
import CartDrawer from '../../components/CartDrawer';
import Hero from './components/Hero';
import ProductIntro from './components/ProductIntro';
import Benefits from './components/Benefits';
import Gallery from './components/Gallery';
import Newsletter from './components/Newsletter';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { getTotalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="https://public.readdy.ai/ai/img_res/d5ceddbe-2c63-4b1d-a590-f01713fe3de9.png" 
                alt="Logo Bánh Hạt Dinh Dưỡng" 
                className="h-12 w-auto"
              />
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#san-pham" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-white hover:text-teal-200'
              }`}>Sản phẩm</a>
              <a href="#loi-ich" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-white hover:text-teal-200'
              }`}>Lợi ích</a>
              <a href="#thu-vien" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-white hover:text-teal-200'
              }`}>Thư viện</a>
              <a href="#lien-he" className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isScrolled ? 'text-gray-700 hover:text-teal-600' : 'text-white hover:text-teal-200'
              }`}>Liên hệ</a>
            </div>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsCartOpen(true)}
                className={`relative w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer ${
                  isScrolled ? 'hover:bg-gray-100' : 'hover:bg-white/20'
                }`}
              >
                <i className={`ri-shopping-cart-line text-2xl ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                }`}></i>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </button>
              <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap">
                Đặt hàng ngay
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <Hero />

      {/* Product Introduction */}
      <ProductIntro />

      {/* Benefits */}
      <Benefits />

      {/* Gallery */}
      <Gallery />

      {/* Newsletter */}
      <Newsletter />

      {/* CTA */}
      <CTA />

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}
