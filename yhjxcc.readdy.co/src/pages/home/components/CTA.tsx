import { useNavigate } from 'react-router-dom';

export default function CTA() {
  const navigate = useNavigate();

  return (
    <section className="py-12 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Sẵn sàng thử bánh hạt dinh dưỡng?
        </h2>
        <p className="text-base text-gray-600 mb-6 max-w-2xl mx-auto">
          Đặt hàng ngay hôm nay và trải nghiệm hương vị thơm ngon, bổ dưỡng từ thiên nhiên
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button 
            onClick={() => navigate('/order')}
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            Đặt hàng ngay
          </button>
          <button 
            onClick={() => {
              const element = document.getElementById('san-pham');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap"
          >
            Xem sản phẩm
          </button>
        </div>
      </div>
    </section>
  );
}
