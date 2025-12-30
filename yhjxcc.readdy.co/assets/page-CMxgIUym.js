import {
    u as m,
    a as g,
    j as e,
    r as l
} from "./index-kCeIywrK.js";

function u({
    isOpen: t,
    onClose: n
}) {
    const {
        cart: s,
        removeFromCart: a,
        updateQuantity: r,
        getTotalPrice: i,
        getTotalItems: h
    } = m(), c = g(), d = () => {
        n(), c("/order")
    };
    return t ? e.jsxs(e.Fragment, {
        children: [e.jsx("div", {
            className: "fixed inset-0 bg-black/50 z-50 transition-opacity",
            onClick: n
        }), e.jsxs("div", {
            className: "fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col",
            children: [e.jsxs("div", {
                className: "flex items-center justify-between px-6 py-5 border-b border-gray-200",
                children: [e.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [e.jsx("i", {
                        className: "ri-shopping-cart-line text-2xl text-teal-600"
                    }), e.jsxs("h2", {
                        className: "text-xl font-bold text-gray-900",
                        children: ["Giỏ hàng (", h(), ")"]
                    })]
                }), e.jsx("button", {
                    onClick: n,
                    className: "w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer",
                    children: e.jsx("i", {
                        className: "ri-close-line text-2xl text-gray-600"
                    })
                })]
            }), e.jsx("div", {
                className: "flex-1 overflow-y-auto px-6 py-4",
                children: s.length === 0 ? e.jsxs("div", {
                    className: "flex flex-col items-center justify-center h-full text-center",
                    children: [e.jsx("div", {
                        className: "w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4",
                        children: e.jsx("i", {
                            className: "ri-shopping-cart-line text-5xl text-gray-400"
                        })
                    }), e.jsx("h3", {
                        className: "text-lg font-semibold text-gray-900 mb-2",
                        children: "Giỏ hàng trống"
                    }), e.jsx("p", {
                        className: "text-sm text-gray-600 mb-6",
                        children: "Thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm"
                    }), e.jsx("button", {
                        onClick: n,
                        className: "bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
                        children: "Tiếp tục mua sắm"
                    })]
                }) : e.jsx("div", {
                    className: "space-y-4",
                    children: s.map(o => e.jsx("div", {
                        className: "bg-gray-50 rounded-xl p-4 hover:bg-gray-100 transition-colors",
                        children: e.jsxs("div", {
                            className: "flex gap-4",
                            children: [e.jsx("div", {
                                className: "w-20 h-20 rounded-lg overflow-hidden flex-shrink-0",
                                children: e.jsx("img", {
                                    src: o.image,
                                    alt: o.name,
                                    className: "w-full h-full object-cover object-top"
                                })
                            }), e.jsxs("div", {
                                className: "flex-1 min-w-0",
                                children: [e.jsx("h3", {
                                    className: "text-sm font-semibold text-gray-900 mb-1 truncate",
                                    children: o.name
                                }), e.jsxs("p", {
                                    className: "text-base font-bold text-teal-600 mb-3",
                                    children: [o.price.toLocaleString("vi-VN"), "đ"]
                                }), e.jsxs("div", {
                                    className: "flex items-center justify-between",
                                    children: [e.jsxs("div", {
                                        className: "flex items-center gap-2 bg-white rounded-full border border-gray-200",
                                        children: [e.jsx("button", {
                                            onClick: () => r(o.id, o.quantity - 1),
                                            className: "w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer",
                                            children: e.jsx("i", {
                                                className: "ri-subtract-line text-gray-600"
                                            })
                                        }), e.jsx("span", {
                                            className: "text-sm font-semibold text-gray-900 min-w-[24px] text-center",
                                            children: o.quantity
                                        }), e.jsx("button", {
                                            onClick: () => r(o.id, o.quantity + 1),
                                            className: "w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer",
                                            children: e.jsx("i", {
                                                className: "ri-add-line text-gray-600"
                                            })
                                        })]
                                    }), e.jsx("button", {
                                        onClick: () => a(o.id),
                                        className: "w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-50 transition-colors cursor-pointer",
                                        children: e.jsx("i", {
                                            className: "ri-delete-bin-line text-red-500"
                                        })
                                    })]
                                })]
                            })]
                        })
                    }, o.id))
                })
            }), s.length > 0 && e.jsxs("div", {
                className: "border-t border-gray-200 px-6 py-5 space-y-4",
                children: [e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [e.jsx("span", {
                        className: "text-base font-medium text-gray-700",
                        children: "Tạm tính:"
                    }), e.jsxs("span", {
                        className: "text-2xl font-bold text-gray-900",
                        children: [i().toLocaleString("vi-VN"), "đ"]
                    })]
                }), e.jsxs("button", {
                    onClick: d,
                    className: "w-full bg-teal-600 hover:bg-teal-700 text-white px-6 py-4 rounded-full text-base font-semibold transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-2",
                    children: [e.jsx("span", {
                        children: "Đặt hàng ngay"
                    }), e.jsx("i", {
                        className: "ri-arrow-right-line text-xl"
                    })]
                }), e.jsx("button", {
                    onClick: n,
                    className: "w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 px-6 py-3 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
                    children: "Tiếp tục mua sắm"
                })]
            })]
        })]
    }) : null
}

function x() {
    const t = g(),
        {
            addToCart: n
        } = m(),
        s = () => {
            n({
                id: "1",
                name: "Bánh hạt dinh dưỡng",
                price: 45e3,
                image: "https://public.readdy.ai/ai/img_res/799980c15743e8dccab2be906de8205d.jpg",
                quantity: 1
            })
        };
    return e.jsxs("section", {
        className: "relative h-[85vh] flex items-center justify-center overflow-hidden",
        children: [e.jsxs("div", {
            className: "absolute inset-0",
            children: [e.jsx("img", {
                src: "https://readdy.ai/api/search-image?query=Artistic%20minimalist%20composition%20featuring%20an%20assortment%20of%20premium%20nutritious%20nuts%20and%20seeds%20including%20almonds%20cashews%20walnuts%20and%20pumpkin%20seeds%20arranged%20elegantly%20on%20a%20clean%20warm%20beige%20surface%20with%20soft%20natural%20lighting%20creating%20gentle%20shadows%20modern%20food%20photography%20style%20with%20organic%20textures%20and%20earthy%20tones%20emphasizing%20health%20and%20wellness%20aesthetic%20simple%20uncluttered%20background&width=1920&height=1080&seq=hero001&orientation=landscape",
                alt: "Bánh hạt dinh dưỡng nền",
                className: "w-full h-full object-cover object-top"
            }), e.jsx("div", {
                className: "absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"
            })]
        }), e.jsxs("div", {
            className: "relative z-10 w-full max-w-7xl mx-auto px-6 py-12 text-center",
            children: [e.jsxs("div", {
                className: "space-y-4",
                children: [e.jsxs("h1", {
                    className: "text-4xl md:text-6xl font-bold text-white leading-tight",
                    children: ["Bánh hạt dinh dưỡng", e.jsx("br", {}), "giòn thơm, fit ngọt"]
                }), e.jsx("p", {
                    className: "text-base md:text-lg text-white/90 max-w-2xl mx-auto",
                    children: "Được làm bằng 100% nguyên liệu tự nhiên từ các loại hạt dinh dưỡng cao cấp. Giàu protein, chất xơ và omega-3 cho sức khỏe tối ưu."
                })]
            }), e.jsxs("div", {
                className: "flex flex-wrap items-center justify-center gap-3 mt-6",
                children: [e.jsx("button", {
                    onClick: () => t("/order"),
                    className: "bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap",
                    children: "Đặt hàng ngay"
                }), e.jsx("button", {
                    onClick: s,
                    className: "bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap",
                    children: "Thêm vào giỏ"
                }), e.jsxs("button", {
                    onClick: () => t("/discount-codes"),
                    className: "bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2",
                    children: [e.jsx("i", {
                        className: "ri-coupon-line text-lg"
                    }), "Mã giảm giá"]
                })]
            })]
        }), e.jsx("div", {
            className: "absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce",
            children: e.jsx("i", {
                className: "ri-arrow-down-line text-2xl text-white"
            })
        })]
    })
}

function p() {
    const [t, n] = l.useState(null), {
        addToCart: s
    } = m(), a = [{
        id: 1,
        name: "Bánh hạt nhân mềm ong",
        description: "Kết hợp hoàn hảo giữa các loại hạt dinh dưỡng với mật ong thiên nhiên",
        price: 28e3,
        priceText: "28.000đ",
        image: "https://public.readdy.ai/ai/img_res/de52680d2ca1470788e7b392be5fe7e4.jpg",
        badge: "Bán chạy",
        ingredients: [{
            name: "Hạnh nhân",
            amount: "30%",
            benefit: "Giàu vitamin E, tốt cho tim mạch"
        }, {
            name: "Hạt điều",
            amount: "25%",
            benefit: "Cung cấp protein và khoáng chất"
        }, {
            name: "Mật ong thiên nhiên",
            amount: "20%",
            benefit: "Năng lượng tự nhiên, chống oxy hóa"
        }, {
            name: "Yến mạch",
            amount: "15%",
            benefit: "Giàu chất xơ, hỗ trợ tiêu hóa"
        }, {
            name: "Hạt chia",
            amount: "10%",
            benefit: "Omega-3, tốt cho não bộ"
        }],
        nutrition: {
            calories: "180 kcal",
            protein: "6g",
            carbs: "22g",
            fat: "8g",
            fiber: "4g"
        }
    }, {
        id: 2,
        name: "Bánh hạt dẻ yến mạch",
        description: "Giàu chất xơ từ yến mạch kết hợp với hạt dẻ thơm ngon bổ dưỡng",
        price: 32e3,
        priceText: "32.000đ",
        image: "https://readdy.ai/api/search-image?query=Wholesome%20oat%20and%20hazelnut%20energy%20bar%20with%20visible%20oat%20flakes%20and%20chopped%20hazelnuts%20placed%20on%20warm%20beige%20surface%20surrounded%20by%20raw%20hazelnuts%20and%20oat%20grains%20soft%20diffused%20lighting%20clean%20minimalist%20composition%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod002&orientation=squarish",
        badge: "Mới",
        ingredients: [{
            name: "Hạt dẻ rang",
            amount: "35%",
            benefit: "Giàu folate, tốt cho hệ thần kinh"
        }, {
            name: "Yến mạch nguyên hạt",
            amount: "30%",
            benefit: "Kiểm soát đường huyết, giảm cholesterol"
        }, {
            name: "Mật ong rừng",
            amount: "15%",
            benefit: "Tăng cường miễn dịch"
        }, {
            name: "Hạt lanh",
            amount: "10%",
            benefit: "Omega-3, chống viêm"
        }, {
            name: "Quế bột",
            amount: "5%",
            benefit: "Điều hòa đường huyết"
        }, {
            name: "Muối biển",
            amount: "5%",
            benefit: "Cân bằng điện giải"
        }],
        nutrition: {
            calories: "195 kcal",
            protein: "7g",
            carbs: "25g",
            fat: "9g",
            fiber: "5g"
        }
    }, {
        id: 3,
        name: "Bánh các loại hạt cao cấp",
        description: "Sự kết hợp đa dạng của 7 loại hạt dinh dưỡng cao cấp nhất",
        price: 35e3,
        priceText: "35.000đ",
        image: "https://readdy.ai/api/search-image?query=Luxury%20mixed%20nut%20bar%20featuring%20seven%20different%20premium%20nuts%20including%20almonds%20walnuts%20pecans%20cashews%20pistachios%20on%20elegant%20warm%20beige%20background%20with%20artfully%20arranged%20whole%20nuts%20professional%20food%20photography%20with%20soft%20shadows%20emphasizing%20premium%20quality%20and%20variety&width=600&height=600&seq=prod003&orientation=squarish",
        badge: "Cao cấp",
        ingredients: [{
            name: "Hạt óc chó",
            amount: "20%",
            benefit: "Omega-3 cao, tốt cho trí nhớ"
        }, {
            name: "Hạt macadamia",
            amount: "15%",
            benefit: "Chất béo lành mạnh, chống lão hóa"
        }, {
            name: "Hạt hạnh nhân",
            amount: "15%",
            benefit: "Vitamin E, tốt cho da"
        }, {
            name: "Hạt điều rang",
            amount: "15%",
            benefit: "Magie, tốt cho xương"
        }, {
            name: "Hạt dẻ cười",
            amount: "10%",
            benefit: "Chất chống oxy hóa"
        }, {
            name: "Hạt bí xanh",
            amount: "10%",
            benefit: "Kẽm, tăng cường sinh lực"
        }, {
            name: "Hạt hướng dương",
            amount: "10%",
            benefit: "Selenium, tăng cường miễn dịch"
        }, {
            name: "Mật ong hoa rừng",
            amount: "5%",
            benefit: "Năng lượng tự nhiên"
        }],
        nutrition: {
            calories: "210 kcal",
            protein: "8g",
            carbs: "20g",
            fat: "12g",
            fiber: "6g"
        }
    }, {
        id: 4,
        name: "Bánh hạt socola đen",
        description: "Hạt dinh dưỡng phủ socola đen nguyên chất 70% cacao",
        price: 38e3,
        priceText: "38.000đ",
        image: "https://readdy.ai/api/search-image?query=Dark%20chocolate%20covered%20nut%20bar%20with%20seventy%20percent%20cacao%20coating%20mixed%20nuts%20visible%20through%20chocolate%20layer%20on%20warm%20beige%20background%20scattered%20cacao%20nibs%20and%20nuts%20around%20elegant%20minimalist%20food%20photography%20emphasizing%20rich%20dark%20chocolate%20and%20premium%20ingredients&width=600&height=600&seq=prod004&orientation=squarish",
        badge: "Yêu thích",
        ingredients: [{
            name: "Socola đen 70%",
            amount: "30%",
            benefit: "Chất chống oxy hóa, tốt cho tim mạch"
        }, {
            name: "Hạt hạnh nhân rang",
            amount: "25%",
            benefit: "Vitamin E, chống lão hóa"
        }, {
            name: "Hạt óc chó",
            amount: "20%",
            benefit: "Omega-3, tăng cường trí nhớ"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Năng lượng tự nhiên"
        }, {
            name: "Bột cacao",
            amount: "10%",
            benefit: "Cải thiện tâm trạng"
        }],
        nutrition: {
            calories: "220 kcal",
            protein: "7g",
            carbs: "24g",
            fat: "13g",
            fiber: "5g"
        }
    }, {
        id: 5,
        name: "Bánh hạt dừa nhiệt đới",
        description: "Vị dừa thơm ngon kết hợp với các loại hạt nhiệt đới",
        price: 3e4,
        priceText: "30.000đ",
        image: "https://readdy.ai/api/search-image?query=Tropical%20coconut%20nut%20bar%20with%20shredded%20coconut%20flakes%20mixed%20tropical%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20fresh%20coconut%20pieces%20and%20tropical%20nuts%20bright%20natural%20lighting%20clean%20minimalist%20composition%20emphasizing%20exotic%20tropical%20flavors%20and%20wholesome%20ingredients&width=600&height=600&seq=prod005&orientation=squarish",
        badge: "Mới",
        ingredients: [{
            name: "Dừa nạo khô",
            amount: "35%",
            benefit: "Chất xơ, tốt cho tiêu hóa"
        }, {
            name: "Hạt điều",
            amount: "25%",
            benefit: "Protein thực vật"
        }, {
            name: "Hạt macadamia",
            amount: "20%",
            benefit: "Chất béo lành mạnh"
        }, {
            name: "Mật ong dừa",
            amount: "15%",
            benefit: "Chỉ số đường huyết thấp"
        }, {
            name: "Vani tự nhiên",
            amount: "5%",
            benefit: "Hương thơm tự nhiên"
        }],
        nutrition: {
            calories: "200 kcal",
            protein: "6g",
            carbs: "23g",
            fat: "11g",
            fiber: "5g"
        }
    }, {
        id: 6,
        name: "Bánh hạt protein cao",
        description: "Công thức đặc biệt với hàm lượng protein cao cho người tập luyện",
        price: 42e3,
        priceText: "42.000đ",
        image: "https://readdy.ai/api/search-image?query=High%20protein%20nutrition%20bar%20packed%20with%20mixed%20nuts%20seeds%20and%20protein%20powder%20on%20warm%20beige%20background%20fitness%20oriented%20composition%20with%20dumbbells%20and%20nuts%20scattered%20around%20emphasizing%20athletic%20performance%20and%20muscle%20building%20healthy%20lifestyle%20photography&width=600&height=600&seq=prod006&orientation=squarish",
        badge: "Thể thao",
        ingredients: [{
            name: "Protein whey",
            amount: "25%",
            benefit: "Xây dựng cơ bắp"
        }, {
            name: "Hạnh nhân",
            amount: "20%",
            benefit: "Protein thực vật"
        }, {
            name: "Hạt điều",
            amount: "20%",
            benefit: "Năng lượng bền vững"
        }, {
            name: "Hạt chia",
            amount: "15%",
            benefit: "Omega-3, phục hồi cơ"
        }, {
            name: "Yến mạch",
            amount: "15%",
            benefit: "Carbs phức hợp"
        }, {
            name: "Mật ong",
            amount: "5%",
            benefit: "Năng lượng nhanh"
        }],
        nutrition: {
            calories: "230 kcal",
            protein: "15g",
            carbs: "20g",
            fat: "10g",
            fiber: "6g"
        }
    }, {
        id: 7,
        name: "Bánh hạt việt quất",
        description: "Việt quất sấy khô kết hợp với hạt dinh dưỡng thơm ngon",
        price: 36e3,
        priceText: "36.000đ",
        image: "https://readdy.ai/api/search-image?query=Cranberry%20nut%20bar%20with%20dried%20cranberries%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20fresh%20and%20dried%20cranberries%20around%20soft%20natural%20lighting%20emphasizing%20vibrant%20red%20cranberries%20and%20wholesome%20nuts%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod007&orientation=squarish",
        badge: "Mới",
        ingredients: [{
            name: "Việt quất sấy",
            amount: "30%",
            benefit: "Chống oxy hóa, tốt cho đường tiết niệu"
        }, {
            name: "Hạnh nhân",
            amount: "25%",
            benefit: "Vitamin E"
        }, {
            name: "Hạt óc chó",
            amount: "20%",
            benefit: "Omega-3"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Năng lượng tự nhiên"
        }, {
            name: "Yến mạch",
            amount: "10%",
            benefit: "Chất xơ"
        }],
        nutrition: {
            calories: "190 kcal",
            protein: "6g",
            carbs: "26g",
            fat: "8g",
            fiber: "5g"
        }
    }, {
        id: 8,
        name: "Bánh hạt bơ đậu phộng",
        description: "Bơ đậu phộng thơm béo kết hợp với các loại hạt giàu dinh dưỡng",
        price: 29e3,
        priceText: "29.000đ",
        image: "https://readdy.ai/api/search-image?query=Peanut%20butter%20nut%20bar%20with%20creamy%20peanut%20butter%20layer%20mixed%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20whole%20peanuts%20and%20nut%20butter%20jar%20soft%20lighting%20emphasizing%20rich%20creamy%20texture%20and%20protein%20packed%20ingredients%20healthy%20snack%20photography&width=600&height=600&seq=prod008&orientation=squarish",
        badge: "Bán chạy",
        ingredients: [{
            name: "Bơ đậu phộng",
            amount: "35%",
            benefit: "Protein cao, năng lượng bền"
        }, {
            name: "Đậu phộng rang",
            amount: "25%",
            benefit: "Protein thực vật"
        }, {
            name: "Yến mạch",
            amount: "20%",
            benefit: "Chất xơ"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Chất ngọt tự nhiên"
        }, {
            name: "Muối biển",
            amount: "5%",
            benefit: "Cân bằng vị"
        }],
        nutrition: {
            calories: "215 kcal",
            protein: "9g",
            carbs: "22g",
            fat: "11g",
            fiber: "4g"
        }
    }, {
        id: 9,
        name: "Bánh hạt matcha Nhật Bản",
        description: "Bột matcha nguyên chất Nhật Bản kết hợp với hạt dinh dưỡng",
        price: 4e4,
        priceText: "40.000đ",
        image: "https://readdy.ai/api/search-image?query=Japanese%20matcha%20green%20tea%20nut%20bar%20with%20vibrant%20green%20matcha%20powder%20coating%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20matcha%20powder%20and%20tea%20leaves%20around%20zen%20minimalist%20composition%20emphasizing%20authentic%20Japanese%20matcha%20and%20premium%20quality%20ingredients&width=600&height=600&seq=prod009&orientation=squarish",
        badge: "Cao cấp",
        ingredients: [{
            name: "Bột matcha Nhật",
            amount: "15%",
            benefit: "Chất chống oxy hóa cao, tăng tập trung"
        }, {
            name: "Hạnh nhân",
            amount: "30%",
            benefit: "Vitamin E"
        }, {
            name: "Hạt điều",
            amount: "25%",
            benefit: "Khoáng chất"
        }, {
            name: "Mật ong",
            amount: "20%",
            benefit: "Năng lượng"
        }, {
            name: "Gạo lứt",
            amount: "10%",
            benefit: "Chất xơ"
        }],
        nutrition: {
            calories: "195 kcal",
            protein: "7g",
            carbs: "23g",
            fat: "9g",
            fiber: "5g"
        }
    }, {
        id: 10,
        name: "Bánh hạt chuối sấy",
        description: "Chuối sấy tự nhiên kết hợp với các loại hạt bổ dưỡng",
        price: 27e3,
        priceText: "27.000đ",
        image: "https://readdy.ai/api/search-image?query=Banana%20nut%20bar%20with%20dried%20banana%20chips%20mixed%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20fresh%20banana%20slices%20and%20whole%20nuts%20natural%20lighting%20emphasizing%20sweet%20banana%20flavor%20and%20wholesome%20ingredients%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod010&orientation=squarish",
        badge: "Mới",
        ingredients: [{
            name: "Chuối sấy",
            amount: "35%",
            benefit: "Kali, tốt cho tim mạch"
        }, {
            name: "Hạt óc chó",
            amount: "25%",
            benefit: "Omega-3"
        }, {
            name: "Yến mạch",
            amount: "20%",
            benefit: "Chất xơ"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Năng lượng"
        }, {
            name: "Quế bột",
            amount: "5%",
            benefit: "Hương vị tự nhiên"
        }],
        nutrition: {
            calories: "185 kcal",
            protein: "5g",
            carbs: "28g",
            fat: "7g",
            fiber: "4g"
        }
    }, {
        id: 11,
        name: "Bánh hạt gừng mật ong",
        description: "Gừng tươi kết hợp mật ong và các loại hạt ấm bụng",
        price: 31e3,
        priceText: "31.000đ",
        image: "https://readdy.ai/api/search-image?query=Ginger%20honey%20nut%20bar%20with%20fresh%20ginger%20pieces%20mixed%20nuts%20drizzled%20with%20golden%20honey%20on%20warm%20beige%20background%20scattered%20ginger%20root%20and%20honeycomb%20around%20warm%20lighting%20emphasizing%20spicy%20ginger%20flavor%20and%20natural%20honey%20sweetness%20healthy%20snack%20photography&width=600&height=600&seq=prod011&orientation=squarish",
        badge: "Đặc biệt",
        ingredients: [{
            name: "Gừng tươi",
            amount: "15%",
            benefit: "Chống viêm, ấm bụng"
        }, {
            name: "Mật ong rừng",
            amount: "25%",
            benefit: "Kháng khuẩn"
        }, {
            name: "Hạnh nhân",
            amount: "25%",
            benefit: "Vitamin E"
        }, {
            name: "Hạt điều",
            amount: "20%",
            benefit: "Protein"
        }, {
            name: "Yến mạch",
            amount: "15%",
            benefit: "Chất xơ"
        }],
        nutrition: {
            calories: "200 kcal",
            protein: "6g",
            carbs: "25g",
            fat: "9g",
            fiber: "4g"
        }
    }, {
        id: 12,
        name: "Bánh hạt táo đỏ",
        description: "Táo đỏ Hàn Quốc kết hợp với hạt dinh dưỡng bổ máu",
        price: 34e3,
        priceText: "34.000đ",
        image: "https://readdy.ai/api/search-image?query=Red%20date%20jujube%20nut%20bar%20with%20dried%20Korean%20red%20dates%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20whole%20red%20dates%20and%20nuts%20around%20soft%20lighting%20emphasizing%20traditional%20Asian%20superfood%20and%20nourishing%20ingredients%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod012&orientation=squarish",
        badge: "Bổ dưỡng",
        ingredients: [{
            name: "Táo đỏ Hàn Quốc",
            amount: "30%",
            benefit: "Bổ máu, tăng cường miễn dịch"
        }, {
            name: "Hạt óc chó",
            amount: "25%",
            benefit: "Omega-3"
        }, {
            name: "Hạt dẻ",
            amount: "20%",
            benefit: "Folate"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Năng lượng"
        }, {
            name: "Gạo lứt",
            amount: "10%",
            benefit: "Chất xơ"
        }],
        nutrition: {
            calories: "190 kcal",
            protein: "6g",
            carbs: "27g",
            fat: "8g",
            fiber: "5g"
        }
    }, {
        id: 13,
        name: "Bánh hạt cam quýt",
        description: "Vỏ cam quýt sấy khô kết hợp với hạt tươi mát",
        price: 33e3,
        priceText: "33.000đ",
        image: "https://readdy.ai/api/search-image?query=Orange%20citrus%20nut%20bar%20with%20dried%20orange%20peel%20zest%20mixed%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20fresh%20orange%20slices%20and%20whole%20nuts%20bright%20natural%20lighting%20emphasizing%20refreshing%20citrus%20flavor%20and%20vitamin%20C%20rich%20ingredients%20healthy%20snack%20photography&width=600&height=600&seq=prod013&orientation=squarish",
        badge: "Mới",
        ingredients: [{
            name: "Vỏ cam sấy",
            amount: "20%",
            benefit: "Vitamin C, chống oxy hóa"
        }, {
            name: "Hạnh nhân",
            amount: "30%",
            benefit: "Vitamin E"
        }, {
            name: "Hạt điều",
            amount: "25%",
            benefit: "Khoáng chất"
        }, {
            name: "Mật ong",
            amount: "20%",
            benefit: "Năng lượng"
        }, {
            name: "Vani",
            amount: "5%",
            benefit: "Hương thơm"
        }],
        nutrition: {
            calories: "185 kcal",
            protein: "6g",
            carbs: "24g",
            fat: "8g",
            fiber: "5g"
        }
    }, {
        id: 14,
        name: "Bánh hạt nho khô",
        description: "Nho khô ngọt tự nhiên kết hợp với các loại hạt thơm ngon",
        price: 3e4,
        priceText: "30.000đ",
        image: "https://readdy.ai/api/search-image?query=Raisin%20nut%20bar%20with%20plump%20golden%20raisins%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20raisins%20and%20whole%20nuts%20around%20soft%20natural%20lighting%20emphasizing%20sweet%20natural%20raisins%20and%20wholesome%20ingredients%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod014&orientation=squarish",
        badge: "Bán chạy",
        ingredients: [{
            name: "Nho khô",
            amount: "35%",
            benefit: "Chất chống oxy hóa, sắt"
        }, {
            name: "Hạt óc chó",
            amount: "25%",
            benefit: "Omega-3"
        }, {
            name: "Hạnh nhân",
            amount: "20%",
            benefit: "Vitamin E"
        }, {
            name: "Yến mạch",
            amount: "15%",
            benefit: "Chất xơ"
        }, {
            name: "Quế",
            amount: "5%",
            benefit: "Hương vị"
        }],
        nutrition: {
            calories: "195 kcal",
            protein: "6g",
            carbs: "28g",
            fat: "8g",
            fiber: "4g"
        }
    }, {
        id: 15,
        name: "Bánh hạt hạt sen",
        description: "Hạt sen tươi kết hợp với các loại hạt thanh mát",
        price: 37e3,
        priceText: "37.000đ",
        image: "https://readdy.ai/api/search-image?query=Lotus%20seed%20nut%20bar%20with%20fresh%20lotus%20seeds%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20lotus%20seeds%20and%20whole%20nuts%20around%20zen%20minimalist%20composition%20emphasizing%20traditional%20Asian%20ingredient%20and%20calming%20properties%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod015&orientation=squarish",
        badge: "Cao cấp",
        ingredients: [{
            name: "Hạt sen tươi",
            amount: "30%",
            benefit: "An thần, tốt cho tim"
        }, {
            name: "Hạnh nhân",
            amount: "25%",
            benefit: "Vitamin E"
        }, {
            name: "Hạt điều",
            amount: "20%",
            benefit: "Protein"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Năng lượng"
        }, {
            name: "Gạo lứt",
            amount: "10%",
            benefit: "Chất xơ"
        }],
        nutrition: {
            calories: "190 kcal",
            protein: "7g",
            carbs: "25g",
            fat: "8g",
            fiber: "5g"
        }
    }, {
        id: 16,
        name: "Bánh hạt bí đỏ",
        description: "Bí đỏ nướng kết hợp với hạt bí và các loại hạt dinh dưỡng",
        price: 32e3,
        priceText: "32.000đ",
        image: "https://readdy.ai/api/search-image?query=Pumpkin%20nut%20bar%20with%20roasted%20pumpkin%20puree%20pumpkin%20seeds%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20pumpkin%20seeds%20and%20autumn%20spices%20around%20warm%20cozy%20lighting%20emphasizing%20seasonal%20pumpkin%20flavor%20and%20wholesome%20ingredients%20healthy%20snack%20photography&width=600&height=600&seq=prod016&orientation=squarish",
        badge: "Mùa thu",
        ingredients: [{
            name: "Bí đỏ nướng",
            amount: "30%",
            benefit: "Beta-carotene, tốt cho mắt"
        }, {
            name: "Hạt bí xanh",
            amount: "25%",
            benefit: "Kẽm, magie"
        }, {
            name: "Hạnh nhân",
            amount: "20%",
            benefit: "Vitamin E"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Năng lượng"
        }, {
            name: "Quế và gừng",
            amount: "10%",
            benefit: "Hương vị ấm áp"
        }],
        nutrition: {
            calories: "185 kcal",
            protein: "7g",
            carbs: "24g",
            fat: "8g",
            fiber: "6g"
        }
    }, {
        id: 17,
        name: "Bánh hạt dâu tây",
        description: "Dâu tây sấy khô kết hợp với các loại hạt tươi mát",
        price: 39e3,
        priceText: "39.000đ",
        image: "https://readdy.ai/api/search-image?query=Strawberry%20nut%20bar%20with%20freeze%20dried%20strawberry%20pieces%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20fresh%20strawberries%20and%20whole%20nuts%20around%20bright%20natural%20lighting%20emphasizing%20vibrant%20red%20strawberries%20and%20refreshing%20flavor%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod017&orientation=squarish",
        badge: "Mới",
        ingredients: [{
            name: "Dâu tây sấy",
            amount: "30%",
            benefit: "Vitamin C, chất chống oxy hóa"
        }, {
            name: "Hạnh nhân",
            amount: "25%",
            benefit: "Vitamin E"
        }, {
            name: "Hạt điều",
            amount: "20%",
            benefit: "Protein"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Năng lượng"
        }, {
            name: "Yến mạch",
            amount: "10%",
            benefit: "Chất xơ"
        }],
        nutrition: {
            calories: "195 kcal",
            protein: "6g",
            carbs: "26g",
            fat: "9g",
            fiber: "5g"
        }
    }, {
        id: 18,
        name: "Bánh hạt cafe espresso",
        description: "Cafe espresso nguyên chất kết hợp với hạt tăng năng lượng",
        price: 35e3,
        priceText: "35.000đ",
        image: "https://readdy.ai/api/search-image?query=Espresso%20coffee%20nut%20bar%20with%20ground%20espresso%20beans%20mixed%20nuts%20on%20warm%20beige%20background%20scattered%20coffee%20beans%20and%20nuts%20around%20rich%20dark%20tones%20emphasizing%20bold%20coffee%20flavor%20and%20energy%20boosting%20ingredients%20healthy%20snack%20photography%20style&width=600&height=600&seq=prod018&orientation=squarish",
        badge: "Năng lượng",
        ingredients: [{
            name: "Cafe espresso",
            amount: "15%",
            benefit: "Tăng tỉnh táo, năng lượng"
        }, {
            name: "Hạnh nhân",
            amount: "30%",
            benefit: "Vitamin E"
        }, {
            name: "Hạt điều",
            amount: "25%",
            benefit: "Protein"
        }, {
            name: "Mật ong",
            amount: "20%",
            benefit: "Năng lượng bền"
        }, {
            name: "Socola đen",
            amount: "10%",
            benefit: "Chất chống oxy hóa"
        }],
        nutrition: {
            calories: "205 kcal",
            protein: "7g",
            carbs: "23g",
            fat: "10g",
            fiber: "5g"
        }
    }, {
        id: 19,
        name: "Bánh hạt dừa sữa",
        description: "Dừa sữa thơm béo kết hợp với các loại hạt nhiệt đới",
        price: 33e3,
        priceText: "33.000đ",
        image: "https://readdy.ai/api/search-image?query=Coconut%20milk%20nut%20bar%20with%20creamy%20coconut%20milk%20coating%20shredded%20coconut%20mixed%20tropical%20nuts%20on%20warm%20beige%20background%20surrounded%20by%20fresh%20coconut%20pieces%20soft%20lighting%20emphasizing%20rich%20creamy%20texture%20and%20tropical%20flavors%20healthy%20snack%20photography&width=600&height=600&seq=prod019&orientation=squarish",
        badge: "Thơm ngon",
        ingredients: [{
            name: "Dừa sữa",
            amount: "30%",
            benefit: "Chất béo lành mạnh"
        }, {
            name: "Dừa nạo",
            amount: "25%",
            benefit: "Chất xơ"
        }, {
            name: "Hạt điều",
            amount: "20%",
            benefit: "Protein"
        }, {
            name: "Mật ong",
            amount: "15%",
            benefit: "Năng lượng"
        }, {
            name: "Vani",
            amount: "10%",
            benefit: "Hương thơm"
        }],
        nutrition: {
            calories: "210 kcal",
            protein: "6g",
            carbs: "24g",
            fat: "11g",
            fiber: "5g"
        }
    }, {
        id: 20,
        name: "Bánh hạt siêu thực phẩm",
        description: "Kết hợp 10 loại siêu thực phẩm dinh dưỡng cao cấp nhất",
        price: 45e3,
        priceText: "45.000đ",
        image: "https://readdy.ai/api/search-image?query=Superfood%20nut%20bar%20packed%20with%20ten%20different%20superfoods%20including%20goji%20berries%20chia%20seeds%20quinoa%20spirulina%20mixed%20premium%20nuts%20on%20warm%20beige%20background%20artfully%20arranged%20superfoods%20around%20emphasizing%20ultimate%20nutrition%20and%20health%20benefits%20premium%20food%20photography&width=600&height=600&seq=prod020&orientation=squarish",
        badge: "Siêu phẩm",
        ingredients: [{
            name: "Hạt chia",
            amount: "15%",
            benefit: "Omega-3, chất xơ"
        }, {
            name: "Quả goji",
            amount: "15%",
            benefit: "Chất chống oxy hóa"
        }, {
            name: "Hạt quinoa",
            amount: "10%",
            benefit: "Protein hoàn chỉnh"
        }, {
            name: "Hạnh nhân",
            amount: "15%",
            benefit: "Vitamin E"
        }, {
            name: "Hạt óc chó",
            amount: "15%",
            benefit: "Omega-3"
        }, {
            name: "Hạt lanh",
            amount: "10%",
            benefit: "Lignans"
        }, {
            name: "Mật ong Manuka",
            amount: "10%",
            benefit: "Kháng khuẩn mạnh"
        }, {
            name: "Bột maca",
            amount: "5%",
            benefit: "Tăng năng lượng"
        }, {
            name: "Spirulina",
            amount: "5%",
            benefit: "Protein, vitamin B12"
        }],
        nutrition: {
            calories: "240 kcal",
            protein: "10g",
            carbs: "26g",
            fat: "12g",
            fiber: "8g"
        }
    }], r = i => {
        s({
            id: i.id,
            name: i.name,
            price: i.price,
            image: i.image
        })
    };
    return e.jsxs("section", {
        id: "san-pham",
        className: "py-12 bg-white",
        children: [e.jsxs("div", {
            className: "max-w-7xl mx-auto px-6",
            children: [e.jsxs("div", {
                className: "text-center mb-10",
                children: [e.jsx("h2", {
                    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-3",
                    children: "Menu bánh hạt"
                }), e.jsx("p", {
                    className: "text-base text-gray-600 max-w-2xl mx-auto",
                    children: "Chọn từ bộ sưu tập 20 loại bánh hạt dinh dưỡng được chế biến thủ công với nguyên liệu cao cấp"
                })]
            }), e.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5",
                children: a.map((i, h) => e.jsxs("div", {
                    className: "group bg-gray-50 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1",
                    children: [e.jsxs("div", {
                        className: "relative w-full h-64 overflow-hidden",
                        children: [e.jsx("img", {
                            src: i.image,
                            alt: i.name,
                            className: "w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
                        }), e.jsx("div", {
                            className: "absolute top-3 right-3",
                            children: e.jsx("span", {
                                className: "bg-teal-600 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap",
                                children: i.badge
                            })
                        })]
                    }), e.jsxs("div", {
                        className: "p-4",
                        children: [e.jsx("h3", {
                            className: "text-lg font-bold text-gray-900 mb-1.5",
                            children: i.name
                        }), e.jsx("p", {
                            className: "text-xs text-gray-600 mb-3 line-clamp-2",
                            children: i.description
                        }), e.jsxs("div", {
                            className: "flex items-center justify-between mb-3",
                            children: [e.jsx("span", {
                                className: "text-xl font-bold text-teal-600",
                                children: i.priceText
                            }), e.jsx("button", {
                                onClick: () => r(i),
                                className: "bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
                                children: "Thêm vào giỏ"
                            })]
                        }), e.jsxs("button", {
                            onClick: () => n(h),
                            className: "w-full border-2 border-teal-600 text-teal-600 hover:bg-teal-50 px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-1.5",
                            children: [e.jsx("i", {
                                className: "ri-information-line"
                            }), "Xem chi tiết"]
                        })]
                    })]
                }, h))
            })]
        }), t !== null && e.jsx("div", {
            className: "fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4",
            onClick: () => n(null),
            children: e.jsxs("div", {
                className: "bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto",
                onClick: i => i.stopPropagation(),
                children: [e.jsxs("div", {
                    className: "sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between",
                    children: [e.jsx("h3", {
                        className: "text-xl font-bold text-gray-900",
                        children: a[t].name
                    }), e.jsx("button", {
                        onClick: () => n(null),
                        className: "w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors cursor-pointer",
                        children: e.jsx("i", {
                            className: "ri-close-line text-xl text-gray-600"
                        })
                    })]
                }), e.jsxs("div", {
                    className: "p-6",
                    children: [e.jsxs("div", {
                        className: "mb-6",
                        children: [e.jsxs("h4", {
                            className: "text-base font-bold text-gray-900 mb-3 flex items-center gap-2",
                            children: [e.jsx("i", {
                                className: "ri-heart-pulse-line text-teal-600"
                            }), "Giá trị dinh dưỡng (mỗi thanh 50g)"]
                        }), e.jsxs("div", {
                            className: "grid grid-cols-2 md:grid-cols-5 gap-3",
                            children: [e.jsxs("div", {
                                className: "bg-teal-50 rounded-lg p-3 text-center",
                                children: [e.jsx("div", {
                                    className: "text-xl font-bold text-teal-600 mb-0.5",
                                    children: a[t].nutrition.calories
                                }), e.jsx("div", {
                                    className: "text-xs text-gray-600",
                                    children: "Năng lượng"
                                })]
                            }), e.jsxs("div", {
                                className: "bg-teal-50 rounded-lg p-3 text-center",
                                children: [e.jsx("div", {
                                    className: "text-xl font-bold text-teal-600 mb-0.5",
                                    children: a[t].nutrition.protein
                                }), e.jsx("div", {
                                    className: "text-xs text-gray-600",
                                    children: "Protein"
                                })]
                            }), e.jsxs("div", {
                                className: "bg-teal-50 rounded-lg p-3 text-center",
                                children: [e.jsx("div", {
                                    className: "text-xl font-bold text-teal-600 mb-0.5",
                                    children: a[t].nutrition.carbs
                                }), e.jsx("div", {
                                    className: "text-xs text-gray-600",
                                    children: "Carbs"
                                })]
                            }), e.jsxs("div", {
                                className: "bg-teal-50 rounded-lg p-3 text-center",
                                children: [e.jsx("div", {
                                    className: "text-xl font-bold text-teal-600 mb-0.5",
                                    children: a[t].nutrition.fat
                                }), e.jsx("div", {
                                    className: "text-xs text-gray-600",
                                    children: "Chất béo"
                                })]
                            }), e.jsxs("div", {
                                className: "bg-teal-50 rounded-lg p-3 text-center",
                                children: [e.jsx("div", {
                                    className: "text-xl font-bold text-teal-600 mb-0.5",
                                    children: a[t].nutrition.fiber
                                }), e.jsx("div", {
                                    className: "text-xs text-gray-600",
                                    children: "Chất xơ"
                                })]
                            })]
                        })]
                    }), e.jsxs("div", {
                        children: [e.jsxs("h4", {
                            className: "text-base font-bold text-gray-900 mb-3 flex items-center gap-2",
                            children: [e.jsx("i", {
                                className: "ri-leaf-line text-teal-600"
                            }), "Thành phần nguyên liệu"]
                        }), e.jsx("div", {
                            className: "space-y-2.5",
                            children: a[t].ingredients.map((i, h) => e.jsxs("div", {
                                className: "bg-gray-50 rounded-lg p-3 hover:bg-gray-100 transition-colors",
                                children: [e.jsxs("div", {
                                    className: "flex items-start justify-between mb-1.5",
                                    children: [e.jsxs("div", {
                                        className: "flex items-center gap-2.5",
                                        children: [e.jsx("div", {
                                            className: "w-1.5 h-1.5 rounded-full bg-teal-600"
                                        }), e.jsx("span", {
                                            className: "font-semibold text-gray-900 text-sm",
                                            children: i.name
                                        })]
                                    }), e.jsx("span", {
                                        className: "text-teal-600 font-bold text-xs",
                                        children: i.amount
                                    })]
                                }), e.jsx("p", {
                                    className: "text-xs text-gray-600 ml-4",
                                    children: i.benefit
                                })]
                            }, h))
                        })]
                    }), e.jsxs("div", {
                        className: "mt-6 flex gap-3",
                        children: [e.jsxs("button", {
                            onClick: () => {
                                r(a[t]), n(null)
                            },
                            className: "flex-1 bg-teal-600 hover:bg-teal-700 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
                            children: ["Thêm vào giỏ - ", a[t].priceText]
                        }), e.jsx("button", {
                            onClick: () => n(null),
                            className: "px-5 py-2.5 border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
                            children: "Đóng"
                        })]
                    })]
                })]
            })
        })]
    })
}

function b() {
    const t = [{
        icon: "ri-heart-pulse-line",
        title: "Tốt cho tim mạch",
        description: "Giàu omega-3 và chất béo lành mạnh giúp giảm cholesterol xấu"
    }, {
        icon: "ri-brain-line",
        title: "Tăng cường trí nhớ",
        description: "Các loại hạt giàu vitamin E và omega-3 tốt cho não bộ"
    }, {
        icon: "ri-battery-charge-line",
        title: "Năng lượng bền vững",
        description: "Protein và chất xơ giúp no lâu, cung cấp năng lượng ổn định"
    }, {
        icon: "ri-shield-check-line",
        title: "Tăng cường miễn dịch",
        description: "Giàu vitamin, khoáng chất và chất chống oxy hóa tự nhiên"
    }, {
        icon: "ri-scales-3-line",
        title: "Hỗ trợ giảm cân",
        description: "Ít đường, nhiều chất xơ giúp kiểm soát cân nặng hiệu quả"
    }, {
        icon: "ri-leaf-line",
        title: "100% tự nhiên",
        description: "Không chất bảo quản, không hương liệu tổng hợp"
    }];
    return e.jsx("section", {
        id: "loi-ich",
        className: "py-12 bg-gradient-to-b from-white to-teal-50",
        children: e.jsxs("div", {
            className: "max-w-7xl mx-auto px-6",
            children: [e.jsxs("div", {
                className: "text-center mb-10",
                children: [e.jsx("h2", {
                    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-3",
                    children: "Lợi ích sức khỏe"
                }), e.jsx("p", {
                    className: "text-base text-gray-600 max-w-2xl mx-auto",
                    children: "Bánh hạt dinh dưỡng mang lại nhiều lợi ích tuyệt vời cho sức khỏe của bạn"
                })]
            }), e.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5",
                children: t.map((n, s) => e.jsxs("div", {
                    className: "bg-white rounded-xl p-5 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 border border-gray-100",
                    children: [e.jsx("div", {
                        className: "w-12 h-12 flex items-center justify-center bg-teal-100 rounded-full mb-3",
                        children: e.jsx("i", {
                            className: `${n.icon} text-2xl text-teal-600`
                        })
                    }), e.jsx("h3", {
                        className: "text-lg font-bold text-gray-900 mb-2",
                        children: n.title
                    }), e.jsx("p", {
                        className: "text-sm text-gray-600",
                        children: n.description
                    })]
                }, s))
            })]
        })
    })
}

function f() {
    const t = [{
        url: "https://public.readdy.ai/ai/img_res/406683ca6a2106042262f3050cf8cdcc.jpg",
        title: "Bánh hạt thủ công"
    }, {
        url: "https://readdy.ai/api/search-image?query=Close%20up%20macro%20shot%20of%20nutrition%20bar%20cross%20section%20showing%20layers%20of%20mixed%20nuts%20seeds%20oats%20and%20honey%20binding%20soft%20focus%20background%20highlighting%20texture%20and%20wholesome%20ingredients%20professional%20food%20photography&width=600&height=800&seq=gallery002&orientation=portrait",
        title: "Chi tiết thành phần"
    }, {
        url: "https://readdy.ai/api/search-image?query=Lifestyle%20shot%20of%20athletic%20woman%20in%20yoga%20outfit%20holding%20nut%20bar%20after%20workout%20with%20water%20bottle%20and%20yoga%20mat%20in%20bright%20modern%20gym%20setting%20emphasizing%20healthy%20active%20lifestyle%20and%20nutritious%20snacking&width=800&height=600&seq=gallery003&orientation=landscape",
        title: "Năng lượng cho tập luyện"
    }, {
        url: "https://readdy.ai/api/search-image?query=Elegant%20product%20photography%20of%20premium%20nut%20bars%20stacked%20on%20marble%20surface%20with%20fresh%20ingredients%20scattered%20around%20including%20almonds%20walnuts%20honey%20jar%20and%20oats%20soft%20diffused%20lighting%20minimalist%20composition&width=600&height=800&seq=gallery004&orientation=portrait",
        title: "Nguyên liệu cao cấp"
    }, {
        url: "https://readdy.ai/api/search-image?query=Family%20breakfast%20scene%20with%20nut%20bars%20on%20wooden%20table%20alongside%20fresh%20fruits%20coffee%20and%20morning%20newspaper%20warm%20cozy%20lighting%20emphasizing%20wholesome%20family%20nutrition%20and%20healthy%20breakfast%20choices&width=800&height=600&seq=gallery005&orientation=landscape",
        title: "Bữa sáng gia đình"
    }, {
        url: "https://readdy.ai/api/search-image?query=Outdoor%20adventure%20scene%20with%20nut%20bars%20in%20backpack%20pocket%20with%20hiking%20boots%20trail%20map%20and%20mountain%20landscape%20background%20emphasizing%20portable%20healthy%20snack%20for%20active%20outdoor%20lifestyle&width=800&height=600&seq=gallery006&orientation=landscape",
        title: "Bữa phụ lý tưởng"
    }];
    return e.jsx("section", {
        id: "thu-vien",
        className: "py-12 bg-white",
        children: e.jsxs("div", {
            className: "max-w-7xl mx-auto px-6",
            children: [e.jsxs("div", {
                className: "text-center mb-10",
                children: [e.jsx("h2", {
                    className: "text-3xl md:text-4xl font-bold text-gray-900 mb-3",
                    children: "Thư viện hình ảnh"
                }), e.jsx("p", {
                    className: "text-base text-gray-600 max-w-2xl mx-auto",
                    children: "Khám phá vẻ đẹp và chất lượng của bánh hạt dinh dưỡng qua bộ sưu tập hình ảnh"
                })]
            }), e.jsx("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                children: t.map((n, s) => e.jsxs("div", {
                    className: "group relative overflow-hidden rounded-xl aspect-[4/3] cursor-pointer",
                    children: [e.jsx("img", {
                        src: n.url,
                        alt: n.title,
                        className: "w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                    }), e.jsx("div", {
                        className: "absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                        children: e.jsx("div", {
                            className: "absolute bottom-0 left-0 right-0 p-4",
                            children: e.jsx("h3", {
                                className: "text-white font-semibold text-base",
                                children: n.title
                            })
                        })
                    })]
                }, s))
            })]
        })
    })
}

function y() {
    const [t, n] = l.useState(""), [s, a] = l.useState(!1), [r, i] = l.useState(""), h = async c => {
        c.preventDefault(), a(!0), i("");
        try {
            await new Promise(d => setTimeout(d, 1e3)), i("Cảm ơn bạn đã đăng ký! Chúng tôi sẽ gửi thông tin ưu đãi sớm nhất."), n("")
        } catch {
            i("Có lỗi xảy ra. Vui lòng thử lại sau.")
        } finally {
            a(!1)
        }
    };
    return e.jsx("section", {
        id: "lien-he",
        className: "py-12 bg-gradient-to-br from-teal-600 to-teal-700",
        children: e.jsxs("div", {
            className: "max-w-4xl mx-auto px-6 text-center",
            children: [e.jsx("div", {
                className: "w-14 h-14 flex items-center justify-center bg-white/20 rounded-full mx-auto mb-4",
                children: e.jsx("i", {
                    className: "ri-mail-line text-3xl text-white"
                })
            }), e.jsx("h2", {
                className: "text-3xl md:text-4xl font-bold text-white mb-3",
                children: "Nhận ưu đãi đặc biệt"
            }), e.jsx("p", {
                className: "text-base text-white/90 mb-6 max-w-2xl mx-auto",
                children: "Đăng ký nhận thông tin về sản phẩm mới, khuyến mãi và mẹo dinh dưỡng hữu ích"
            }), e.jsxs("form", {
                onSubmit: h,
                className: "max-w-md mx-auto",
                children: [e.jsxs("div", {
                    className: "flex gap-2",
                    children: [e.jsx("input", {
                        type: "email",
                        value: t,
                        onChange: c => n(c.target.value),
                        placeholder: "Nhập email của bạn",
                        required: !0,
                        className: "flex-1 px-5 py-3 rounded-full text-sm border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white/40 transition-colors"
                    }), e.jsx("button", {
                        type: "submit",
                        disabled: s,
                        className: "bg-white hover:bg-gray-100 text-teal-600 px-6 py-3 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50",
                        children: s ? "Đang gửi..." : "Đăng ký"
                    })]
                }), r && e.jsx("p", {
                    className: "mt-3 text-sm text-white/90",
                    children: r
                })]
            }), e.jsxs("div", {
                className: "flex items-center justify-center gap-4 mt-6",
                children: [e.jsx("a", {
                    href: "#",
                    className: "w-9 h-9 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer",
                    children: e.jsx("i", {
                        className: "ri-facebook-fill text-lg text-white"
                    })
                }), e.jsx("a", {
                    href: "#",
                    className: "w-9 h-9 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer",
                    children: e.jsx("i", {
                        className: "ri-instagram-line text-lg text-white"
                    })
                }), e.jsx("a", {
                    href: "#",
                    className: "w-9 h-9 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer",
                    children: e.jsx("i", {
                        className: "ri-youtube-line text-lg text-white"
                    })
                }), e.jsx("a", {
                    href: "#",
                    className: "w-9 h-9 flex items-center justify-center bg-white/20 hover:bg-white/30 rounded-full transition-colors cursor-pointer",
                    children: e.jsx("i", {
                        className: "ri-tiktok-line text-lg text-white"
                    })
                })]
            })]
        })
    })
}

function w() {
    const t = g();
    return e.jsx("section", {
        className: "py-12 bg-white",
        children: e.jsxs("div", {
            className: "max-w-4xl mx-auto px-6 text-center",
            children: [e.jsx("h2", {
                className: "text-3xl md:text-4xl font-bold text-gray-900 mb-3",
                children: "Sẵn sàng thử bánh hạt dinh dưỡng?"
            }), e.jsx("p", {
                className: "text-base text-gray-600 mb-6 max-w-2xl mx-auto",
                children: "Đặt hàng ngay hôm nay và trải nghiệm hương vị thơm ngon, bổ dưỡng từ thiên nhiên"
            }), e.jsxs("div", {
                className: "flex flex-wrap items-center justify-center gap-3",
                children: [e.jsx("button", {
                    onClick: () => t("/order"),
                    className: "bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap",
                    children: "Đặt hàng ngay"
                }), e.jsx("button", {
                    onClick: () => {
                        document.getElementById("san-pham") ? .scrollIntoView({
                            behavior: "smooth"
                        })
                    },
                    className: "bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-200 px-8 py-3 rounded-full text-base font-semibold transition-all cursor-pointer whitespace-nowrap",
                    children: "Xem sản phẩm"
                })]
            })]
        })
    })
}

function j() {
    return e.jsx("footer", {
        className: "bg-gradient-to-br from-gray-900 to-gray-800 text-white py-10",
        children: e.jsxs("div", {
            className: "max-w-7xl mx-auto px-6",
            children: [e.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-4 gap-8 mb-8",
                children: [e.jsxs("div", {
                    className: "md:col-span-1",
                    children: [e.jsx("img", {
                        src: "https://public.readdy.ai/ai/img_res/d5ceddbe-2c63-4b1d-a590-f01713fe3de9.png",
                        alt: "Logo",
                        className: "h-10 w-auto mb-3"
                    }), e.jsx("p", {
                        className: "text-sm text-gray-400",
                        children: "Bánh hạt dinh dưỡng 100% tự nhiên, thơm ngon và bổ dưỡng cho sức khỏe của bạn."
                    })]
                }), e.jsxs("div", {
                    children: [e.jsx("h3", {
                        className: "text-base font-bold mb-3",
                        children: "Sản phẩm"
                    }), e.jsxs("ul", {
                        className: "space-y-2",
                        children: [e.jsx("li", {
                            children: e.jsx("a", {
                                href: "#san-pham",
                                className: "text-sm text-gray-400 hover:text-white transition-colors cursor-pointer",
                                children: "Menu bánh hạt"
                            })
                        }), e.jsx("li", {
                            children: e.jsx("a", {
                                href: "#loi-ich",
                                className: "text-sm text-gray-400 hover:text-white transition-colors cursor-pointer",
                                children: "Lợi ích sức khỏe"
                            })
                        }), e.jsx("li", {
                            children: e.jsx("a", {
                                href: "#thu-vien",
                                className: "text-sm text-gray-400 hover:text-white transition-colors cursor-pointer",
                                children: "Thư viện ảnh"
                            })
                        })]
                    })]
                }), e.jsxs("div", {
                    children: [e.jsx("h3", {
                        className: "text-base font-bold mb-3",
                        children: "Hỗ trợ"
                    }), e.jsxs("ul", {
                        className: "space-y-2",
                        children: [e.jsx("li", {
                            children: e.jsx("a", {
                                href: "#",
                                className: "text-sm text-gray-400 hover:text-white transition-colors cursor-pointer",
                                children: "Chính sách đổi trả"
                            })
                        }), e.jsx("li", {
                            children: e.jsx("a", {
                                href: "#",
                                className: "text-sm text-gray-400 hover:text-white transition-colors cursor-pointer",
                                children: "Hướng dẫn đặt hàng"
                            })
                        }), e.jsx("li", {
                            children: e.jsx("a", {
                                href: "#",
                                className: "text-sm text-gray-400 hover:text-white transition-colors cursor-pointer",
                                children: "Câu hỏi thường gặp"
                            })
                        })]
                    })]
                }), e.jsxs("div", {
                    children: [e.jsx("h3", {
                        className: "text-base font-bold mb-3",
                        children: "Liên hệ"
                    }), e.jsxs("ul", {
                        className: "space-y-2",
                        children: [e.jsxs("li", {
                            className: "flex items-center gap-2 text-sm text-gray-400",
                            children: [e.jsx("i", {
                                className: "ri-phone-line"
                            }), e.jsx("span", {
                                children: "1900 xxxx"
                            })]
                        }), e.jsxs("li", {
                            className: "flex items-center gap-2 text-sm text-gray-400",
                            children: [e.jsx("i", {
                                className: "ri-mail-line"
                            }), e.jsx("span", {
                                children: "info@banhhat.vn"
                            })]
                        }), e.jsxs("li", {
                            className: "flex items-center gap-2 text-sm text-gray-400",
                            children: [e.jsx("i", {
                                className: "ri-map-pin-line"
                            }), e.jsx("span", {
                                children: "Hà Nội, Việt Nam"
                            })]
                        })]
                    })]
                })]
            }), e.jsxs("div", {
                className: "border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-3",
                children: [e.jsx("p", {
                    className: "text-sm text-gray-400",
                    children: "© 2024 Bánh Hạt Dinh Dưỡng. All rights reserved."
                }), e.jsx("div", {
                    className: "flex items-center gap-4",
                    children: e.jsx("a", {
                        href: "https://readdy.ai/?ref=logo",
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "text-sm text-gray-400 hover:text-white transition-colors cursor-pointer",
                        children: "Powered by Readdy"
                    })
                })]
            })]
        })
    })
}

function N() {
    const [t, n] = l.useState(!1), [s, a] = l.useState(!1), {
        getTotalItems: r
    } = m();
    return l.useEffect(() => {
        const i = () => {
            n(window.scrollY > 50)
        };
        return window.addEventListener("scroll", i), () => window.removeEventListener("scroll", i)
    }, []), e.jsxs("div", {
        className: "min-h-screen bg-white",
        children: [e.jsx("nav", {
            className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${t?"bg-white shadow-md":"bg-transparent"}`,
            children: e.jsx("div", {
                className: "max-w-7xl mx-auto px-6 py-4",
                children: e.jsxs("div", {
                    className: "flex items-center justify-between",
                    children: [e.jsx("div", {
                        className: "flex items-center gap-3",
                        children: e.jsx("img", {
                            src: "https://public.readdy.ai/ai/img_res/d5ceddbe-2c63-4b1d-a590-f01713fe3de9.png",
                            alt: "Logo Bánh Hạt Dinh Dưỡng",
                            className: "h-12 w-auto"
                        })
                    }), e.jsxs("div", {
                        className: "hidden md:flex items-center gap-8",
                        children: [e.jsx("a", {
                            href: "#san-pham",
                            className: `text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${t?"text-gray-700 hover:text-teal-600":"text-white hover:text-teal-200"}`,
                            children: "Sản phẩm"
                        }), e.jsx("a", {
                            href: "#loi-ich",
                            className: `text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${t?"text-gray-700 hover:text-teal-600":"text-white hover:text-teal-200"}`,
                            children: "Lợi ích"
                        }), e.jsx("a", {
                            href: "#thu-vien",
                            className: `text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${t?"text-gray-700 hover:text-teal-600":"text-white hover:text-teal-200"}`,
                            children: "Thư viện"
                        }), e.jsx("a", {
                            href: "#lien-he",
                            className: `text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${t?"text-gray-700 hover:text-teal-600":"text-white hover:text-teal-200"}`,
                            children: "Liên hệ"
                        })]
                    }), e.jsxs("div", {
                        className: "flex items-center gap-4",
                        children: [e.jsxs("button", {
                            onClick: () => a(!0),
                            className: `relative w-10 h-10 flex items-center justify-center rounded-full transition-colors cursor-pointer ${t?"hover:bg-gray-100":"hover:bg-white/20"}`,
                            children: [e.jsx("i", {
                                className: `ri-shopping-cart-line text-2xl ${t?"text-gray-700":"text-white"}`
                            }), r() > 0 && e.jsx("span", {
                                className: "absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center",
                                children: r()
                            })]
                        }), e.jsx("button", {
                            className: "bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
                            children: "Đặt hàng ngay"
                        })]
                    })]
                })
            })
        }), e.jsx(x, {}), e.jsx(p, {}), e.jsx(b, {}), e.jsx(f, {}), e.jsx(y, {}), e.jsx(w, {}), e.jsx(j, {}), e.jsx(u, {
            isOpen: s,
            onClose: () => a(!1)
        })]
    })
}
export {
    N as
    default
};
//# sourceMappingURL=page-CMxgIUym.js.map