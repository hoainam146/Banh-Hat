export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div className="md:col-span-1">
            <img 
              src="https://public.readdy.ai/ai/img_res/d5ceddbe-2c63-4b1d-a590-f01713fe3de9.png" 
              alt="Logo" 
              className="h-10 w-auto mb-3"
            />
            <p className="text-sm text-gray-400">
              Bánh hạt dinh dưỡng 100% tự nhiên, thơm ngon và bổ dưỡng cho sức khỏe của bạn.
            </p>
          </div>

          {/* Sản phẩm */}
          <div>
            <h3 className="text-base font-bold mb-3">Sản phẩm</h3>
            <ul className="space-y-2">
              <li><a href="#san-pham" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Menu bánh hạt</a></li>
              <li><a href="#loi-ich" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Lợi ích sức khỏe</a></li>
              <li><a href="#thu-vien" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Thư viện ảnh</a></li>
            </ul>
          </div>

          {/* Hỗ trợ */}
          <div>
            <h3 className="text-base font-bold mb-3">Hỗ trợ</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Chính sách đổi trả</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Hướng dẫn đặt hàng</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">Câu hỏi thường gặp</a></li>
            </ul>
          </div>

          {/* Liên hệ */}
          <div>
            <h3 className="text-base font-bold mb-3">Liên hệ</h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <i className="ri-phone-line"></i>
                <span>1900 xxxx</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <i className="ri-mail-line"></i>
                <span>info@banhhat.vn</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <i className="ri-map-pin-line"></i>
                <span>Hà Nội, Việt Nam</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-sm text-gray-400">
            © 2024 Bánh Hạt Dinh Dưỡng. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="https://readdy.ai/?ref=logo" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer">
              Powered by Readdy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
