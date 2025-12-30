import { useNavigate } from 'react-router-dom';
import { useCart } from '../../../contexts/CartContext';

export default function Hero() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: '1',
      name: 'Bánh hạt dinh dưỡng',
      price: 45000,
      image: 'https://public.readdy.ai/ai/img_res/799980c15743e8dccab2be906de8205d.jpg',
      quantity: 1
    });
  };

  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://readdy.ai/api/search-image?query=Artistic%20minimalist%20composition%20featuring%20an%20assortment%20of%20premium%20nutritious%20nuts%20and%20seeds%20including%20almonds%20cashews%20walnuts%20and%20pumpkin%20seeds%20arranged%20elegantly%20on%20a%20clean%20warm%20beige%20surface%20with%20soft%20natural%20lighting%20creating%20gentle%20shadows%20modern%20food%20photography%20style%20with%20organic%20textures%20and%20earthy%20tones%20emphasizing%20health%20and%20wellness%20aesthetic%20simple%20uncluttered%20background&width=1920&height=1080&seq=hero001&orientation=landscape" 
          alt="Bánh hạt dinh dưỡng nền" 
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 text-center">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
            Bánh hạt dinh dưỡng<br />giòn thơm, fit ngọt
          </h1>
          <p className="text-base md:text-lg text-white/90 max-w-2xl mx-auto">
            Được làm bằng 100% nguyên liệu tự nhiên từ các loại hạt dinh dưỡng cao cấp. 
            Giàu protein, chất xơ và omega-3 cho sức khỏe tối ưu.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
          <button 
            onClick={() => navigate('/order')}
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            Đặt hàng ngay
          </button>
          <button 
            onClick={handleAddToCart}
            className="bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            Thêm vào giỏ
          </button>
          <button 
            onClick={() => navigate('/discount-codes')}
            className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2"
          >
            <i className="ri-coupon-line text-lg"></i>
            Mã giảm giá
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
        <i className="ri-arrow-down-line text-2xl text-white"></i>
      </div>
    </section>
  );
}
