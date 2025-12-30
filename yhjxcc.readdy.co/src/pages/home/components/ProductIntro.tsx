import { useState } from 'react';
import { useCart } from '../../../contexts/CartContext';

export default function ProductIntro() {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const { addToCart } = useCart();

  const products = [
    {
      id: 1,
      name: 'Bánh hạt nhân mềm ong',
      description: 'Kết hợp hoàn hảo giữa các loại hạt dinh dưỡng với mật ong thiên nhiên',
      price: 28000,
      priceText: '28.000đ',
      image: 'https://public.readdy.ai/ai/img_res/de52680d2ca1470788e7b392be5fe7e4.jpg',
      badge: 'Bán chạy',
      ingredients: [
        { name: 'Hạnh nhân', amount: '30%', benefit: 'Giàu vitamin E, tốt cho tim mạch' },
        { name: 'Hạt điều', amount: '25%', benefit: 'Cung cấp protein và khoáng chất' },
        { name: 'Mật ong thiên nhiên', amount: '20%', benefit: 'Năng lượng tự nhiên, chống oxy hóa' },
        { name: 'Yến mạch', amount: '15%', benefit: 'Giàu chất xơ, hỗ trợ tiêu hóa' },
        { name: 'Hạt chia', amount: '10%', benefit: 'Omega-3, tốt cho não bộ' }
      ],
      nutrition: {
        calories: '180 kcal',
        protein: '6g',
        carbs: '22g',
        fat: '8g',
        fiber: '4g'
      }
    },
    {
      id: 2,
      name: 'Bánh hạt dẻ yến mạch',
      description: 'Giàu chất xơ từ yến mạch kết hợp với hạt dẻ thơm ngon bổ dưỡng',
      price: 32000,
      priceText: '32.000đ',
      image: 'https://readdy.ai/api/search-image?query=Wholesome%20oat%20and%20hazelnut%20energy%20bar%20with%20visible%20oat%20flakes%20and%20chopped%20hazelnuts%20placed%20on%20warm%20beige%20surface%20surrounded%20by%20raw%20hazelnuts%20and%20oat%20grains%20soft%20diffused%20lighting%20clean%20minimalist%20composition%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod002&orientation=squarish',
      badge: 'Mới',
      ingredients: [
        { name: 'Hạt dẻ rang', amount: '35%', benefit: 'Giàu folate, tốt cho hệ thần kinh' },
        { name: 'Yến mạch nguyên hạt', amount: '30%', benefit: 'Kiểm soát đường huyết, giảm cholesterol' },
        { name: 'Mật ong rừng', amount: '15%', benefit: 'Tăng cường miễn dịch' },
        { name: 'Hạt lanh', amount: '10%', benefit: 'Omega-3, chống viêm' },
        { name: 'Quế bột', amount: '5%', benefit: 'Điều hòa đường huyết' },
        { name: 'Muối biển', amount: '5%', benefit: 'Cân bằng điện giải' }
      ],
      nutrition: {
        calories: '195 kcal',
        protein: '7g',
        carbs: '25g',
        fat: '9g',
        fiber: '5g'
      }
    },
    {
      id: 3,
      name: 'Bánh các loại hạt cao cấp',
      description: 'Sự kết hợp đa dạng của 7 loại hạt dinh dưỡng cao cấp nhất',
      price: 35000,
      priceText: '35.000đ',
      image: 'https://readdy.ai/api/search-image?query=Luxury%20mixed%20nut%20bar%20featuring%20seven%20different%20premium%20nuts%20including%20almonds%20walnuts%20pecans%20cashews%20pistachios%20on%20elegant%20warm%20beige%20background%20with%20artfully%20arranged%20whole%20nuts%20professional%20food%20photography%20with%20soft%20shadows%20emphasizing%20premium%20quality%20and%20variety&width=600&height=600&seq=prod003&orientation=squarish',
      badge: 'Cao cấp',
      ingredients: [
        { name: 'Hạt óc chó', amount: '20%', benefit: 'Omega-3 cao, tốt cho trí nhớ' },
        { name: 'Hạt macadamia', amount: '15%', benefit: 'Chất béo lành mạnh, chống lão hóa' },
        { name: 'Hạt hạnh nhân', amount: '15%', benefit: 'Vitamin E, tốt cho da' },
        { name: 'Hạt điều rang', amount: '15%', benefit: 'Magie, tốt cho xương' },
        { name: 'Hạt dẻ cười', amount: '10%', benefit: 'Chất chống oxy hóa' },
        { name: 'Hạt bí xanh', amount: '10%', benefit: 'Kẽm, tăng cường sinh lực' },
        { name: 'Hạt hướng dương', amount: '10%', benefit: 'Selenium, tăng cường miễn dịch' },
        { name: 'Mật ong hoa rừng', amount: '5%', benefit: 'Năng lượng tự nhiên' }
      ],
      nutrition: {
        calories: '210 kcal',
        protein: '8g',
        carbs: '20g',
        fat: '12g',
        fiber: '6g'
      }
    },
    {
      id: 4,
      name: 'Bánh hạt socola đen',
      description: 'Hạt dinh dưỡng phủ socola đen nguyên chất 70% cacao',
      price: 38000,
      priceText: '38.000đ',
      image: 'https://readdy.ai/api/search-image?query=Dark%20chocolate%20covered%20nut%20bar%20with%20seventy%20percent%20cacao%20coating%20mixed%20nuts%20visible%20through%20chocolate%20layer%20on%20warm%20beige%20background%20scattered%20cacao%20nibs%20and%20nuts%20around%20elegant%20minimalist%20food%20photography%20emphasizing%20rich%20dark%20chocolate%20and%20premium%20ingredients&width=600&height=600&seq=prod004&orientation=squarish',
      badge: 'Yêu thích',
      ingredients: [
        { name: 'Socola đen 70%', amount: '30%', benefit: 'Chất chống oxy hóa, tốt cho tim mạch' },
        { name: 'Hạt hạnh nhân rang', amount: '25%', benefit: 'Vitamin E, chống lão hóa' },
        { name: 'Hạt óc chó', amount: '20%', benefit: 'Omega-3, tăng cường trí nhớ' },
        { name: 'Mật ong', amount: '15%', benefit: 'Năng lượng tự nhiên' },
        { name: 'Bột cacao', amount: '10%', benefit: 'Cải thiện tâm trạng' }
      ],
      nutrition: {
        calories: '220 kcal',
        protein: '7g',
        carbs: '24g',
        fat: '13g',
        fiber: '5g'
      }
    },
    {
      id: 5,
      name: 'Bánh hạt dừa nhiệt đới',
      description: 'Vị dừa thơm ngon kết hợp với các loại hạt nhiệt đới',
      price: 30000,
      priceText: '30.000đ',
      image: 'https://readdy.ai/api/search-image?query=Tropical%20coconut%20nut%20bar%20with%20shredded%20coconut%20flakes%20mixed%20tropical%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20fresh%20coconut%20pieces%20and%20tropical%20nuts%20bright%20natural%20lighting%20clean%20minimalist%20composition%20emphasizing%20exotic%20tropical%20flavors%20and%20wholesome%20ingredients&width=600&height=600&seq=prod005&orientation=squarish',
      badge: 'Mới',
      ingredients: [
        { name: 'Dừa nạo khô', amount: '35%', benefit: 'Chất xơ, tốt cho tiêu hóa' },
        { name: 'Hạt điều', amount: '25%', benefit: 'Protein thực vật' },
        { name: 'Hạt macadamia', amount: '20%', benefit: 'Chất béo lành mạnh' },
        { name: 'Mật ong dừa', amount: '15%', benefit: 'Chỉ số đường huyết thấp' },
        { name: 'Vani tự nhiên', amount: '5%', benefit: 'Hương thơm tự nhiên' }
      ],
      nutrition: {
        calories: '200 kcal',
        protein: '6g',
        carbs: '23g',
        fat: '11g',
        fiber: '5g'
      }
    },
    {
      id: 6,
      name: 'Bánh hạt protein cao',
      description: 'Công thức đặc biệt với hàm lượng protein cao cho người tập luyện',
      price: 42000,
      priceText: '42.000đ',
      image: 'https://readdy.ai/api/search-image?query=High%20protein%20nutrition%20bar%20packed%20with%20mixed%20nuts%20seeds%20and%20protein%20powder%20on%20warm%20beige%20background%20fitness%20oriented%20composition%20with%20dumbbells%20and%20nuts%20scattered%20around%20emphasizing%20athletic%20performance%20and%20muscle%20building%20healthy%20lifestyle%20photography&width=600&height=600&seq=prod006&orientation=squarish',
      badge: 'Thể thao',
      ingredients: [
        { name: 'Protein whey', amount: '25%', benefit: 'Xây dựng cơ bắp' },
        { name: 'Hạnh nhân', amount: '20%', benefit: 'Protein thực vật' },
        { name: 'Hạt điều', amount: '20%', benefit: 'Năng lượng bền vững' },
        { name: 'Hạt chia', amount: '15%', benefit: 'Omega-3, phục hồi cơ' },
        { name: 'Yến mạch', amount: '15%', benefit: 'Carbs phức hợp' },
        { name: 'Mật ong', amount: '5%', benefit: 'Năng lượng nhanh' }
      ],
      nutrition: {
        calories: '230 kcal',
        protein: '15g',
        carbs: '20g',
        fat: '10g',
        fiber: '6g'
      }
    },
    {
      id: 7,
      name: 'Bánh hạt việt quất',
      description: 'Việt quất sấy khô kết hợp với hạt dinh dưỡng thơm ngon',
      price: 36000,
      priceText: '36.000đ',
      image: 'https://readdy.ai/api/search-image?query=Cranberry%20nut%20bar%20with%20dried%20cranberries%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20fresh%20and%20dried%20cranberries%20around%20soft%20natural%20lighting%20emphasizing%20vibrant%20red%20cranberries%20and%20wholesome%20nuts%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod007&orientation=squarish',
      badge: 'Mới',
      ingredients: [
        { name: 'Việt quất sấy', amount: '30%', benefit: 'Chống oxy hóa, tốt cho đường tiết niệu' },
        { name: 'Hạnh nhân', amount: '25%', benefit: 'Vitamin E' },
        { name: 'Hạt óc chó', amount: '20%', benefit: 'Omega-3' },
        { name: 'Mật ong', amount: '15%', benefit: 'Năng lượng tự nhiên' },
        { name: 'Yến mạch', amount: '10%', benefit: 'Chất xơ' }
      ],
      nutrition: {
        calories: '190 kcal',
        protein: '6g',
        carbs: '26g',
        fat: '8g',
        fiber: '5g'
      }
    },
    {
      id: 8,
      name: 'Bánh hạt bơ đậu phộng',
      description: 'Bơ đậu phộng thơm béo kết hợp với các loại hạt giàu dinh dưỡng',
      price: 29000,
      priceText: '29.000đ',
      image: 'https://readdy.ai/api/search-image?query=Peanut%20butter%20nut%20bar%20with%20creamy%20peanut%20butter%20layer%20mixed%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20whole%20peanuts%20and%20nut%20butter%20jar%20soft%20lighting%20emphasizing%20rich%20creamy%20texture%20and%20protein%20packed%20ingredients%20healthy%20snack%20photography&width=600&height=600&seq=prod008&orientation=squarish',
      badge: 'Bán chạy',
      ingredients: [
        { name: 'Bơ đậu phộng', amount: '35%', benefit: 'Protein cao, năng lượng bền' },
        { name: 'Đậu phộng rang', amount: '25%', benefit: 'Protein thực vật' },
        { name: 'Yến mạch', amount: '20%', benefit: 'Chất xơ' },
        { name: 'Mật ong', amount: '15%', benefit: 'Chất ngọt tự nhiên' },
        { name: 'Muối biển', amount: '5%', benefit: 'Cân bằng vị' }
      ],
      nutrition: {
        calories: '215 kcal',
        protein: '9g',
        carbs: '22g',
        fat: '11g',
        fiber: '4g'
      }
    },
    {
      id: 9,
      name: 'Bánh hạt matcha Nhật Bản',
      description: 'Bột matcha nguyên chất Nhật Bản kết hợp với hạt dinh dưỡng',
      price: 40000,
      priceText: '40.000đ',
      image: 'https://readdy.ai/api/search-image?query=Japanese%20matcha%20green%20tea%20nut%20bar%20with%20vibrant%20green%20matcha%20powder%20coating%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20matcha%20powder%20and%20tea%20leaves%20around%20zen%20minimalist%20composition%20emphasizing%20authentic%20Japanese%20matcha%20and%20premium%20quality%20ingredients&width=600&height=600&seq=prod009&orientation=squarish',
      badge: 'Cao cấp',
      ingredients: [
        { name: 'Bột matcha Nhật', amount: '15%', benefit: 'Chất chống oxy hóa cao, tăng tập trung' },
        { name: 'Hạnh nhân', amount: '30%', benefit: 'Vitamin E' },
        { name: 'Hạt điều', amount: '25%', benefit: 'Khoáng chất' },
        { name: 'Mật ong', amount: '20%', benefit: 'Năng lượng' },
        { name: 'Gạo lứt', amount: '10%', benefit: 'Chất xơ' }
      ],
      nutrition: {
        calories: '195 kcal',
        protein: '7g',
        carbs: '23g',
        fat: '9g',
        fiber: '5g'
      }
    },
    {
      id: 10,
      name: 'Bánh hạt chuối sấy',
      description: 'Chuối sấy tự nhiên kết hợp với các loại hạt bổ dưỡng',
      price: 27000,
      priceText: '27.000đ',
      image: 'https://readdy.ai/api/search-image?query=Banana%20nut%20bar%20with%20dried%20banana%20chips%20mixed%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20fresh%20banana%20slices%20and%20whole%20nuts%20natural%20lighting%20emphasizing%20sweet%20banana%20flavor%20and%20wholesome%20ingredients%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod010&orientation=squarish',
      badge: 'Mới',
      ingredients: [
        { name: 'Chuối sấy', amount: '35%', benefit: 'Kali, tốt cho tim mạch' },
        { name: 'Hạt óc chó', amount: '25%', benefit: 'Omega-3' },
        { name: 'Yến mạch', amount: '20%', benefit: 'Chất xơ' },
        { name: 'Mật ong', amount: '15%', benefit: 'Năng lượng' },
        { name: 'Quế bột', amount: '5%', benefit: 'Hương vị tự nhiên' }
      ],
      nutrition: {
        calories: '185 kcal',
        protein: '5g',
        carbs: '28g',
        fat: '7g',
        fiber: '4g'
      }
    },
    {
      id: 11,
      name: 'Bánh hạt gừng mật ong',
      description: 'Gừng tươi kết hợp mật ong và các loại hạt ấm bụng',
      price: 31000,
      priceText: '31.000đ',
      image: 'https://readdy.ai/api/search-image?query=Ginger%20honey%20nut%20bar%20with%20fresh%20ginger%20pieces%20mixed%20nuts%20drizzled%20with%20golden%20honey%20on%20warm%20beige%20background%20scattered%20ginger%20root%20and%20honeycomb%20around%20warm%20lighting%20emphasizing%20spicy%20ginger%20flavor%20and%20natural%20honey%20sweetness%20healthy%20snack%20photography&width=600&height=600&seq=prod011&orientation=squarish',
      badge: 'Đặc biệt',
      ingredients: [
        { name: 'Gừng tươi', amount: '15%', benefit: 'Chống viêm, ấm bụng' },
        { name: 'Mật ong rừng', amount: '25%', benefit: 'Kháng khuẩn' },
        { name: 'Hạnh nhân', amount: '25%', benefit: 'Vitamin E' },
        { name: 'Hạt điều', amount: '20%', benefit: 'Protein' },
        { name: 'Yến mạch', amount: '15%', benefit: 'Chất xơ' }
      ],
      nutrition: {
        calories: '200 kcal',
        protein: '6g',
        carbs: '25g',
        fat: '9g',
        fiber: '4g'
      }
    },
    {
      id: 12,
      name: 'Bánh hạt táo đỏ',
      description: 'Táo đỏ Hàn Quốc kết hợp với hạt dinh dưỡng bổ máu',
      price: 34000,
      priceText: '34.000đ',
      image: 'https://readdy.ai/api/search-image?query=Red%20date%20jujube%20nut%20bar%20with%20dried%20Korean%20red%20dates%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20whole%20red%20dates%20and%20nuts%20around%20soft%20lighting%20emphasizing%20traditional%20Asian%20superfood%20and%20nourishing%20ingredients%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod012&orientation=squarish',
      badge: 'Bổ dưỡng',
      ingredients: [
        { name: 'Táo đỏ Hàn Quốc', amount: '30%', benefit: 'Bổ máu, tăng cường miễn dịch' },
        { name: 'Hạt óc chó', amount: '25%', benefit: 'Omega-3' },
        { name: 'Hạt dẻ', amount: '20%', benefit: 'Folate' },
        { name: 'Mật ong', amount: '15%', benefit: 'Năng lượng' },
        { name: 'Gạo lứt', amount: '10%', benefit: 'Chất xơ' }
      ],
      nutrition: {
        calories: '190 kcal',
        protein: '6g',
        carbs: '27g',
        fat: '8g',
        fiber: '5g'
      }
    },
    {
      id: 13,
      name: 'Bánh hạt cam quýt',
      description: 'Vỏ cam quýt sấy khô kết hợp với hạt tươi mát',
      price: 33000,
      priceText: '33.000đ',
      image: 'https://readdy.ai/api/search-image?query=Orange%20citrus%20nut%20bar%20with%20dried%20orange%20peel%20zest%20mixed%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20fresh%20orange%20slices%20and%20whole%20nuts%20bright%20natural%20lighting%20emphasizing%20refreshing%20citrus%20flavor%20and%20vitamin%20C%20rich%20ingredients%20healthy%20snack%20photography&width=600&height=600&seq=prod013&orientation=squarish',
      badge: 'Mới',
      ingredients: [
        { name: 'Vỏ cam sấy', amount: '20%', benefit: 'Vitamin C, chống oxy hóa' },
        { name: 'Hạnh nhân', amount: '30%', benefit: 'Vitamin E' },
        { name: 'Hạt điều', amount: '25%', benefit: 'Khoáng chất' },
        { name: 'Mật ong', amount: '20%', benefit: 'Năng lượng' },
        { name: 'Vani', amount: '5%', benefit: 'Hương thơm' }
      ],
      nutrition: {
        calories: '185 kcal',
        protein: '6g',
        carbs: '24g',
        fat: '8g',
        fiber: '5g'
      }
    },
    {
      id: 14,
      name: 'Bánh hạt nho khô',
      description: 'Nho khô ngọt tự nhiên kết hợp với các loại hạt thơm ngon',
      price: 30000,
      priceText: '30.000đ',
      image: 'https://readdy.ai/api/search-image?query=Raisin%20nut%20bar%20with%20plump%20golden%20raisins%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20raisins%20and%20whole%20nuts%20around%20soft%20natural%20lighting%20emphasizing%20sweet%20natural%20raisins%20and%20wholesome%20ingredients%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod014&orientation=squarish',
      badge: 'Bán chạy',
      ingredients: [
        { name: 'Nho khô', amount: '35%', benefit: 'Chất chống oxy hóa, sắt' },
        { name: 'Hạt óc chó', amount: '25%', benefit: 'Omega-3' },
        { name: 'Hạnh nhân', amount: '20%', benefit: 'Vitamin E' },
        { name: 'Yến mạch', amount: '15%', benefit: 'Chất xơ' },
        { name: 'Quế', amount: '5%', benefit: 'Hương vị' }
      ],
      nutrition: {
        calories: '195 kcal',
        protein: '6g',
        carbs: '28g',
        fat: '8g',
        fiber: '4g'
      }
    },
    {
      id: 15,
      name: 'Bánh hạt hạt sen',
      description: 'Hạt sen tươi kết hợp với các loại hạt thanh mát',
      price: 37000,
      priceText: '37.000đ',
      image: 'https://readdy.ai/api/search-image?query=Lotus%20seed%20nut%20bar%20with%20fresh%20lotus%20seeds%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20lotus%20seeds%20and%20whole%20nuts%20around%20zen%20minimalist%20composition%20emphasizing%20traditional%20Asian%20ingredient%20and%20calming%20properties%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod015&orientation=squarish',
      badge: 'Cao cấp',
      ingredients: [
        { name: 'Hạt sen tươi', amount: '30%', benefit: 'An thần, tốt cho tim' },
        { name: 'Hạnh nhân', amount: '25%', benefit: 'Vitamin E' },
        { name: 'Hạt điều', amount: '20%', benefit: 'Protein' },
        { name: 'Mật ong', amount: '15%', benefit: 'Năng lượng' },
        { name: 'Gạo lứt', amount: '10%', benefit: 'Chất xơ' }
      ],
      nutrition: {
        calories: '190 kcal',
        protein: '7g',
        carbs: '25g',
        fat: '8g',
        fiber: '5g'
      }
    },
    {
      id: 16,
      name: 'Bánh hạt bí đỏ',
      description: 'Bí đỏ nướng kết hợp với hạt bí và các loại hạt dinh dưỡng',
      price: 32000,
      priceText: '32.000đ',
      image: 'https://readdy.ai/api/search-image?query=Pumpkin%20nut%20bar%20with%20roasted%20pumpkin%20puree%20pumpkin%20seeds%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20pumpkin%20seeds%20and%20autumn%20spices%20around%20warm%20cozy%20lighting%20emphasizing%20seasonal%20pumpkin%20flavor%20and%20wholesome%20ingredients%20healthy%20snack%20photography&width=600&height=600&seq=prod016&orientation=squarish',
      badge: 'Mùa thu',
      ingredients: [
        { name: 'Bí đỏ nướng', amount: '30%', benefit: 'Beta-carotene, tốt cho mắt' },
        { name: 'Hạt bí xanh', amount: '25%', benefit: 'Kẽm, magie' },
        { name: 'Hạnh nhân', amount: '20%', benefit: 'Vitamin E' },
        { name: 'Mật ong', amount: '15%', benefit: 'Năng lượng' },
        { name: 'Quế và gừng', amount: '10%', benefit: 'Hương vị ấm áp' }
      ],
      nutrition: {
        calories: '185 kcal',
        protein: '7g',
        carbs: '24g',
        fat: '8g',
        fiber: '6g'
      }
    },
    {
      id: 17,
      name: 'Bánh hạt dâu tây',
      description: 'Dâu tây sấy khô kết hợp với các loại hạt tươi mát',
      price: 39000,
      priceText: '39.000đ',
      image: 'https://readdy.ai/api/search-image?query=Strawberry%20nut%20bar%20with%20freeze%20dried%20strawberry%20pieces%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20fresh%20strawberries%20and%20whole%20nuts%20around%20bright%20natural%20lighting%20emphasizing%20vibrant%20red%20strawberries%20and%20refreshing%20flavor%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod017&orientation=squarish',
      badge: 'Mới',
      ingredients: [
        { name: 'Dâu tây sấy', amount: '30%', benefit: 'Vitamin C, chất chống oxy hóa' },
        { name: 'Hạnh nhân', amount: '25%', benefit: 'Vitamin E' },
        { name: 'Hạt điều', amount: '20%', benefit: 'Protein' },
        { name: 'Mật ong', amount: '15%', benefit: 'Năng lượng' },
        { name: 'Yến mạch', amount: '10%', benefit: 'Chất xơ' }
      ],
      nutrition: {
        calories: '195 kcal',
        protein: '6g',
        carbs: '26g',
        fat: '9g',
        fiber: '5g'
      }
    },
    {
      id: 18,
      name: 'Bánh hạt cafe espresso',
      description: 'Cafe espresso nguyên chất kết hợp với hạt tăng năng lượng',
      price: 35000,
      priceText: '35.000đ',
      image: 'https://readdy.ai/api/search-image?query=Espresso%20coffee%20nut%20bar%20with%20ground%20espresso%20beans%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20coffee%20beans%20and%20nuts%20around%20rich%20dark%20tones%20emphasizing%20bold%20coffee%20flavor%20and%20energy%20boosting%20ingredients%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod018&orientation=squarish',
      badge: 'Năng lượng',
      ingredients: [
        { name: 'Cafe espresso', amount: '15%', benefit: 'Tăng tỉnh táo, năng lượng' },
        { name: 'Hạnh nhân', amount: '30%', benefit: 'Vitamin E' },
        { name: 'Hạt điều', amount: '25%', benefit: 'Protein' },
        { name: 'Mật ong', amount: '20%', benefit: 'Năng lượng bền' },
        { name: 'Socola đen', amount: '10%', benefit: 'Chất chống oxy hóa' }
      ],
      nutrition: {
        calories: '205 kcal',
        protein: '7g',
        carbs: '23g',
        fat: '10g',
        fiber: '5g'
      }
    },
    {
      id: 19,
      name: 'Bánh hạt dừa sữa',
      description: 'Dừa sữa thơm béo kết hợp với các loại hạt nhiệt đới',
      price: 33000,
      priceText: '33.000đ',
      image: 'https://readdy.ai/api/search-image?query=Coconut%20milk%20nut%20bar%20with%20creamy%20coconut%20milk%20coating%20shredded%20coconut%20mixed%20tropical%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20fresh%20coconut%20pieces%20soft%20lighting%20emphasizing%20rich%20creamy%20texture%20and%20tropical%20flavors%20healthy%20snack%20photography&width=600&height=600&seq=prod019&orientation=squarish',
      badge: 'Thơm ngon',
      ingredients: [
        { name: 'Dừa sữa', amount: '30%', benefit: 'Chất béo lành mạnh' },
        { name: 'Dừa nạo', amount: '25%', benefit: 'Chất xơ' },
        { name: 'Hạt điều', amount: '20%', benefit: 'Protein' },
        { name: 'Mật ong', amount: '15%', benefit: 'Năng lượng' },
        { name: 'Vani', amount: '10%', benefit: 'Hương thơm' }
      ],
      nutrition: {
        calories: '210 kcal',
        protein: '6g',
        carbs: '24g',
        fat: '11g',
        fiber: '5g'
      }
    },
    {
      id: 20,
      name: 'Bánh hạt siêu thực phẩm',
      description: 'Kết hợp 10 loại siêu thực phẩm dinh dưỡng cao cấp nhất',
      price: 45000,
      priceText: '45.000đ',
      image: 'https://readdy.ai/api/search-image?query=Superfood%20nut%20bar%20packed%20with%20ten%20different%20superfoods%20including%20goji%20berries%20chia%20seeds%20quinoa%20spirulina%20mixed%20premium%20nuts%20on%20warm%20beige%20background%20artfully%20arranged%20superfoods%20around%20emphasizing%20ultimate%20nutrition%20and%20health%20benefits%20premium%20food%20photography&width=600&height=600&seq=prod020&orientation=squarish',
      badge: 'Siêu phẩm',
      ingredients: [
        { name: 'Hạt chia', amount: '15%', benefit: 'Omega-3, chất xơ' },
        { name: 'Quả goji', amount: '15%', benefit: 'Chất chống oxy hóa' },
        { name: 'Hạt quinoa', amount: '10%', benefit: 'Protein hoàn chỉnh' },
        { name: 'Hạnh nhân', amount: '15%', benefit: 'Vitamin E' },
        { name: 'Hạt óc chó', amount: '15%', benefit: 'Omega-3' },
        { name: 'Hạt lanh', amount: '10%', benefit: 'Lignans' },
        { name: 'Mật ong Manuka', amount: '10%', benefit: 'Kháng khuẩn mạnh' },
        { name: 'Bột maca', amount: '5%', benefit: 'Tăng năng lượng' },
        { name: 'Spirulina', amount: '5%', benefit: 'Protein, vitamin B12' }
      ],
      nutrition: {
        calories: '240 kcal',
        protein: '10g',
        carbs: '26g',
        fat: '12g',
        fiber: '8g'
      }
    }
  ];

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });
  };

  return (
    <section id="san-pham" className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Menu bánh hạt
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Chọn từ bộ sưu tập 20 loại bánh hạt dinh dưỡng được chế biến thủ công với nguyên liệu cao cấp
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product, index) => (
            <div 
              key={index}
              className="group bg-gray-50 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative w-full h-64 overflow-hidden">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3">
                  <span className="bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                    {product.badge}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 mb-1.5">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-bold text-teal-600">
                    {product.priceText}
                  </span>
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Thêm vào giỏ
                  </button>
                </div>
                <button 
                  onClick={() => setSelectedProduct(index)}
                  className="w-full border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5"
                >
                  <i className="ri-information-line"></i>
                  Xem chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal chi tiết thành phần */}
      {selectedProduct !== null && (
        <div 
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">
                {products[selectedProduct].name}
              </h3>
              <button 
                onClick={() => setSelectedProduct(null)}
                className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-xl text-gray-600"></i>
              </button>
            </div>

            <div className="p-6">
              {/* Thông tin dinh dưỡng */}
              <div className="mb-6">
                <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-heart-pulse-line text-teal-600"></i>
                  Giá trị dinh dưỡng (mỗi thanh 50g)
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  <div className="bg-teal-50 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-teal-600 mb-0.5">
                      {products[selectedProduct].nutrition.calories}
                    </div>
                    <div className="text-xs text-gray-600">Năng lượng</div>
                  </div>
                  <div className="bg-teal-50 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-teal-600 mb-0.5">
                      {products[selectedProduct].nutrition.protein}
                    </div>
                    <div className="text-xs text-gray-600">Protein</div>
                  </div>
                  <div className="bg-teal-50 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-teal-600 mb-0.5">
                      {products[selectedProduct].nutrition.carbs}
                    </div>
                    <div className="text-xs text-gray-600">Carbs</div>
                  </div>
                  <div className="bg-teal-50 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-teal-600 mb-0.5">
                      {products[selectedProduct].nutrition.fat}
                    </div>
                    <div className="text-xs text-gray-600">Chất béo</div>
                  </div>
                  <div className="bg-teal-50 rounded-lg p-3 text-center">
                    <div className="text-xl font-bold text-teal-600 mb-0.5">
                      {products[selectedProduct].nutrition.fiber}
                    </div>
                    <div className="text-xs text-gray-600">Chất xơ</div>
                  </div>
                </div>
              </div>

              {/* Thành phần chi tiết */}
              <div>
                <h4 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <i className="ri-leaf-line text-teal-600"></i>
                  Thành phần nguyên liệu
                </h4>
                <div className="space-y-2.5">
                  {products[selectedProduct].ingredients.map((ingredient, idx) => (
                    <div 
                      key={idx}
                      className="bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-1.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-teal-600"></div>
                          <span className="font-semibold text-gray-900 text-sm">
                            {ingredient.name}
                          </span>
                        </div>
                        <span className="text-teal-600 font-bold text-xs">
                          {ingredient.amount}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 ml-4">
                        {ingredient.benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nút hành động */}
              <div className="mt-6 flex gap-3">
                <button 
                  onClick={() => {
                    handleAddToCart(products[selectedProduct]);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  Thêm vào giỏ - {products[selectedProduct].priceText}
                </button>
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="px-5 py-2.5 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
