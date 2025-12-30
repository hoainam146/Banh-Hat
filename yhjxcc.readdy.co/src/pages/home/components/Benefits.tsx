export default function Benefits() {
  const benefits = [
    {
      icon: 'ri-heart-pulse-line',
      title: 'Tốt cho tim mạch',
      description: 'Giàu omega-3 và chất béo lành mạnh giúp giảm cholesterol xấu'
    },
    {
      icon: 'ri-brain-line',
      title: 'Tăng cường trí nhớ',
      description: 'Các loại hạt giàu vitamin E và omega-3 tốt cho não bộ'
    },
    {
      icon: 'ri-battery-charge-line',
      title: 'Năng lượng bền vững',
      description: 'Protein và chất xơ giúp no lâu, cung cấp năng lượng ổn định'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Tăng cường miễn dịch',
      description: 'Giàu vitamin, khoáng chất và chất chống oxy hóa tự nhiên'
    },
    {
      icon: 'ri-scales-3-line',
      title: 'Hỗ trợ giảm cân',
      description: 'Ít đường, nhiều chất xơ giúp kiểm soát cân nặng hiệu quả'
    },
    {
      icon: 'ri-leaf-line',
      title: '100% tự nhiên',
      description: 'Không chất bảo quản, không hương liệu tổng hợp'
    }
  ];

  return (
    <section id="loi-ich" className="py-12 bg-gradient-to-b from-white to-teal-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Lợi ích sức khỏe
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Bánh hạt dinh dưỡng mang lại nhiều lợi ích tuyệt vời cho sức khỏe của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-5 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-teal-100 rounded-full mb-3">
                <i className={`${benefit.icon} text-2xl text-teal-600`}></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-sm text-gray-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
