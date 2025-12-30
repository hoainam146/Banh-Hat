export default function Gallery() {
  const images = [
    {
      url: 'https://public.readdy.ai/ai/img_res/406683ca6a2106042262f3050cf8cdcc.jpg',
      title: 'Bánh hạt thủ công'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Close%20up%20macro%20shot%20of%20nutrition%20bar%20cross%20section%20showing%20layers%20of%20mixed%20nuts%20seeds%20oats%20and%20honey%20binding%20soft%20focus%20background%20highlighting%20texture%20and%20wholesome%20ingredients%20professional%20food%20photography&width=600&height=800&seq=gallery002&orientation=portrait',
      title: 'Chi tiết thành phần'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Lifestyle%20shot%20of%20athletic%20woman%20in%20yoga%20outfit%20holding%20nut%20bar%20after%20workout%20with%20water%20bottle%20and%20yoga%20mat%20in%20bright%20modern%20gym%20setting%20emphasizing%20healthy%20active%20lifestyle%20and%20nutritious%20snacking&width=800&height=600&seq=gallery003&orientation=landscape',
      title: 'Năng lượng cho tập luyện'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Elegant%20product%20photography%20of%20premium%20nut%20bars%20stacked%20on%20marble%20surface%20with%20fresh%20ingredients%20scattered%20around%20including%20almonds%20walnuts%20honey%20jar%20and%20oats%20soft%20diffused%20lighting%20minimalist%20composition&width=600&height=800&seq=gallery004&orientation=portrait',
      title: 'Nguyên liệu cao cấp'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Family%20breakfast%20scene%20with%20nut%20bars%20on%20wooden%20table%20alongside%20fresh%20fruits%20coffee%20and%20morning%20newspaper%20warm%20cozy%20lighting%20emphasizing%20wholesome%20family%20nutrition%20and%20healthy%20breakfast%20choices&width=800&height=600&seq=gallery005&orientation=landscape',
      title: 'Bữa sáng gia đình'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Outdoor%20adventure%20scene%20with%20nut%20bars%20in%20backpack%20pocket%20with%20hiking%20boots%20trail%20map%20and%20mountain%20landscape%20background%20emphasizing%20portable%20healthy%20snack%20for%20active%20outdoor%20lifestyle&width=800&height=600&seq=gallery006&orientation=landscape',
      title: 'Bữa phụ lý tưởng'
    }
  ];

  return (
    <section id="thu-vien" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Thư viện hình ảnh
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Khám phá vẻ đẹp và chất lượng của bánh hạt dinh dưỡng qua bộ sưu tập hình ảnh
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer"
            >
              <img 
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-semibold text-base">
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
