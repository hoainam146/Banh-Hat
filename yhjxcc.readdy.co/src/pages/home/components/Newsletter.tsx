import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setMessage('Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi thông tin ưu đãi sớm nhất.');
      setEmail('');
    } catch (error) {
      setMessage('Có lỗi xảy ra. Vui lòng thử lại sau.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="lien-he" className="py-12 bg-gradient-to-br from-teal-600 to-teal-700">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="w-14 h-14 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-4">
          <i className="ri-mail-line text-3xl text-white"></i>
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Nhận ưu đãi đặc biệt
        </h2>
        <p className="text-base text-white/90 mb-6 max-w-2xl mx-auto">
          Đăng ký nhận thông tin về sản phẩm mới, khuyến mãi và mẹo dinh dưỡng hữu ích
        </p>

        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex gap-2">
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Nhập email của bạn"
              required
              className="flex-1 px-5 py-3 rounded-full text-sm border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white/40 transition-colors"
            />
            <button 
              type="submit"
              disabled={isSubmitting}
              className="bg-white hover:bg-gray-100 text-teal-600 px-6 py-3 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50"
            >
              {isSubmitting ? 'Đang gửi...' : 'Đăng ký'}
            </button>
          </div>
          {message && (
            <p className="mt-3 text-sm text-white/90">
              {message}
            </p>
          )}
        </form>

        <div className="flex items-center justify-center gap-4 mt-6">
          <a href="#" className="w-9 h-9 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer">
            <i className="ri-facebook-fill text-lg text-white"></i>
          </a>
          <a href="#" className="w-9 h-9 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer">
            <i className="ri-instagram-line text-lg text-white"></i>
          </a>
          <a href="#" className="w-9 h-9 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer">
            <i className="ri-youtube-line text-lg text-white"></i>
          </a>
          <a href="#" className="w-9 h-9 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer">
            <i className="ri-tiktok-line text-lg text-white"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
