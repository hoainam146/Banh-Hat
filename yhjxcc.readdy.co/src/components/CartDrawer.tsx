import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate('/order');
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <i className="ri-shopping-cart-line text-2xl text-teal-600"></i>
            <h2 className="text-xl font-bold text-gray-900">
              Giỏ hàng ({getTotalItems()})
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-2xl text-gray-600"></i>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <i className="ri-shopping-cart-line text-5xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Giỏ hàng trống
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm
              </p>
              <button 
                onClick={onClose}
                className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Tiếp tục mua sắm
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div 
                  key={item.id}
                  className="bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold text-gray-900 mb-1 truncate">
                        {item.name}
                      </h3>
                      <p className="text-base font-bold text-teal-600 mb-3">
                        {item.price.toLocaleString('vi-VN')}đ
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 bg-white rounded-full border border-gray-200">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                          >
                            <i className="ri-subtract-line text-gray-600"></i>
                          </button>
                          <span className="text-sm font-semibold text-gray-900 min-w-[24px] text-center">
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
                          >
                            <i className="ri-add-line text-gray-600"></i>
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <i className="ri-delete-bin-line text-red-500"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-gray-200 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-base font-medium text-gray-700">
                Tạm tính:
              </span>
              <span className="text-2xl font-bold text-gray-900">
                {getTotalPrice().toLocaleString('vi-VN')}đ
              </span>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white px-6 py-4 rounded-full text-base font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
            >
              <span>Đặt hàng ngay</span>
              <i className="ri-arrow-right-line text-xl"></i>
            </button>
            <button 
              onClick={onClose}
              className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        )}
      </div>
    </>
  );
}
