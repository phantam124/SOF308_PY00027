// import { ref } from 'vue'

// // ====== Data sản phẩm (mẫu) ======
// const LF = (tags, seed) => {
//   const path = tags.map(t => encodeURIComponent(t)).join(',')
//   return `https://loremflickr.com/800/800/${path}?lock=${seed}`
// }

// export const products = ref([
//   // ===== Quần áo =====
//   { id: 1,  category: 'quan-ao', name: 'Áo Thun Cao Cấp 2025', description: 'Cotton 100% thoáng mát, form vừa.', price: 259000, image: LF(['tshirt','clothes','cotton'], 1) },
//   { id: 2,  category: 'quan-ao', name: 'Áo Sơ Mi Oxford', description: 'Chống nhăn nhẹ, công sở lịch sự.', price: 379000, image: LF(['oxford','shirt','formal'], 2) },
//   { id: 3,  category: 'quan-ao', name: 'Quần Jeans Slim Fit', description: 'Co giãn tốt, bền màu.', price: 499000, image: LF(['jeans','denim','slim fit'], 3) },
//   { id: 4,  category: 'quan-ao', name: 'Váy Midi Dáng A', description: 'Nữ tính, dễ phối đồ.', price: 429000, image: LF(['midi','skirt','fashion'], 4) },
//   { id: 5,  category: 'quan-ao', name: 'Áo Polo Basic', description: 'Thoáng khí, phù hợp dạo phố.', price: 299000, image: LF(['polo','shirt','casual'], 5) },
//   { id: 6,  category: 'quan-ao', name: 'Quần Short Kaki', description: 'Mềm, thoải mái ngày hè.', price: 289000, image: LF(['shorts','khaki','men'], 6) },
//   { id: 7,  category: 'quan-ao', name: 'Áo Cardigan Len', description: 'Len mềm, giữ ấm tốt.', price: 389000, image: LF(['cardigan','knitwear','sweater'], 7) },
//   { id: 8,  category: 'quan-ao', name: 'Áo Blazer Basic', description: 'Phom chuẩn, lên dáng đẹp.', price: 659000, image: LF(['blazer','jacket','minimal'], 8) },
//   { id: 9,  category: 'quan-ao', name: 'Quần Tây Công Sở', description: 'Lịch sự, dễ phối áo sơ mi.', price: 479000, image: LF(['trousers','dress pants','office'], 9) },
//   { id: 10, category: 'quan-ao', name: 'Áo Thun Oversize', description: 'Form rộng, street style.', price: 269000, image: LF(['oversized','tshirt','streetwear'], 10) },

//   // ===== Áo khoác =====
//   { id: 11, category: 'ao-khoac', name: 'Áo Khoác Hoodie', description: 'Nỉ dày dặn, ấm áp.', price: 459000, image: LF(['hoodie','sweatshirt'], 11) },
//   { id: 12, category: 'ao-khoac', name: 'Áo Khoác Denim', description: 'Denim dày, cá tính.', price: 549000, image: LF(['denim','jacket'], 12) },
//   { id: 13, category: 'ao-khoac', name: 'Áo Khoác Bomber', description: 'Phong cách năng động.', price: 599000, image: LF(['bomber','jacket'], 13) },
//   { id: 14, category: 'ao-khoac', name: 'Áo Khoác Puffer', description: 'Siêu ấm, chống gió.', price: 899000, image: LF(['puffer','jacket','winter'], 14) },
//   { id: 15, category: 'ao-khoac', name: 'Áo Khoác Trench', description: 'Thanh lịch, đi mưa nhẹ.', price: 1199000, image: LF(['trench','coat','beige'], 15) },
//   { id: 16, category: 'ao-khoac', name: 'Áo Khoác Da', description: 'Cá tính, bền bỉ.', price: 1499000, image: LF(['leather','jacket'], 16) },
//   { id: 17, category: 'ao-khoac', name: 'Áo Khoác Dạ', description: 'Giữ ấm tốt, sang trọng.', price: 1299000, image: LF(['wool','coat'], 17) },
//   { id: 18, category: 'ao-khoac', name: 'Áo Khoác Windbreaker', description: 'Chống gió, nhẹ.', price: 649000, image: LF(['windbreaker','jacket','lightweight'], 18) },

//   // ===== Giày dép =====
//   { id: 19, category: 'giay-dep', name: 'Giày Sneaker Trắng', description: 'Tối giản, dễ phối.', price: 699000, image: LF(['sneakers','white','minimal'], 19) },
//   { id: 20, category: 'giay-dep', name: 'Giày Chạy Bộ ProRun', description: 'Êm chân, hỗ trợ vận động.', price: 1199000, image: LF(['running','shoes','sport'], 20) },
//   { id: 21, category: 'giay-dep', name: 'Giày Lười Da Loafer', description: 'Thanh lịch, tiện dụng.', price: 949000, image: LF(['loafer','leather','shoes'], 21) },
//   { id: 22, category: 'giay-dep', name: 'Sandal Quai Ngang', description: 'Nhẹ nhàng, thoáng mát.', price: 259000, image: LF(['sandals','strap'], 22) },
//   { id: 23, category: 'giay-dep', name: 'Boots Da Cổ Lửng', description: 'Cứng cáp, mùa lạnh.', price: 1499000, image: LF(['boots','ankle','leather'], 23) },
//   { id: 24, category: 'giay-dep', name: 'Giày Cao Gót Classic', description: 'Tối giản, tôn dáng.', price: 799000, image: LF(['high','heels','classic'], 24) },
//   { id: 25, category: 'giay-dep', name: 'Dép Slides Daily', description: 'Êm chân, chống trượt.', price: 159000, image: LF(['slides','sandals'], 25) },
//   { id: 26, category: 'giay-dep', name: 'Giày Thể Thao Retro', description: 'Phong cách cổ điển.', price: 889000, image: LF(['retro','sneakers'], 26) },
//   { id: 27, category: 'giay-dep', name: 'Giày Tây Derby', description: 'Da thật, lịch lãm.', price: 1299000, image: LF(['derby','shoes','leather'], 27) },
//   { id: 28, category: 'giay-dep', name: 'Giày Sneaker Chunky', description: 'Đế dày xu hướng.', price: 999000, image: LF(['chunky','sneakers','fashion'], 28) },

//   // ===== Phụ kiện =====
//   { id: 29, category: 'phu-kien', name: 'Thắt Lưng Da', description: 'Da thật, bền bỉ.', price: 349000, image: LF(['leather','belt','accessory'], 29) },
//   { id: 30, category: 'phu-kien', name: 'Mũ Lưỡi Trai', description: 'Chống nắng, thời trang.', price: 159000, image: LF(['baseball','cap','hat'], 30) },
//   { id: 31, category: 'phu-kien', name: 'Kính Mát UV400', description: 'Chống tia UV, nhẹ.', price: 399000, image: LF(['sunglasses','uv','fashion'], 31) },
//   { id: 32, category: 'phu-kien', name: 'Ví Da Mini', description: 'Gọn, nhiều ngăn.', price: 299000, image: LF(['leather','wallet','minimal'], 32) },
//   { id: 33, category: 'phu-kien', name: 'Khăn Choàng Len', description: 'Giữ ấm, mềm mại.', price: 259000, image: LF(['scarf','knit','winter'], 33) },
//   { id: 34, category: 'phu-kien', name: 'Vớ Cotton 5 Đôi', description: 'Thoáng khí, êm ái.', price: 119000, image: LF(['socks','cotton'], 34) },
//   { id: 35, category: 'phu-kien', name: 'Nón Beanie Len', description: 'Giữ ấm mùa đông.', price: 179000, image: LF(['beanie','hat','knit'], 35) },
//   { id: 36, category: 'phu-kien', name: 'Balo Du Lịch', description: 'Bền bỉ, nhiều ngăn.', price: 450000, image: LF(['backpack','travel'], 36) },
//   { id: 37, category: 'phu-kien', name: 'Đồng Hồ Quartz', description: 'Thiết kế tối giản.', price: 899000, image: LF(['watch','quartz','minimal'], 37) },
//   { id: 38, category: 'phu-kien', name: 'Túi Tote Canvas', description: 'Nhẹ, thân thiện môi trường.', price: 189000, image: LF(['tote','bag','canvas'], 38) },
// ])

// // ====== Categories ======
// export const categories = ref([
//   { value: 'quan-ao', label: 'Quần áo' },
//   { value: 'ao-khoac', label: 'Áo khoác' },
//   { value: 'giay-dep', label: 'Giày dép' },
//   { value: 'phu-kien', label: 'Phụ kiện' },
// ])

// // ====== Price Ranges ======
// export const priceRanges = ref([
//   { value: 'ALL', label: 'Tất cả', min: 0, max: Number.POSITIVE_INFINITY },
//   { value: 'LT200', label: 'Dưới 200.000₫', min: 0, max: 200000 },
//   { value: '200-500', label: '200.000₫ - 500.000₫', min: 200000, max: 500000 },
//   { value: '500-1000', label: '500.000₫ - 1.000.000₫', min: 500000, max: 1000000 },
//   { value: '1000-2000', label: '1.000.000₫ - 2.000.000₫', min: 1000000, max: 2000000 },
//   { value: 'GT2000', label: 'Trên 2.000.000₫', min: 2000000, max: Number.POSITIVE_INFINITY },
// ])

// // ====== Methods ======
// export const getProductById = (id) => {
//   return products.value.find(p => p.id === id)
// }

// export const getProductsByCategory = (category) => {
//   return products.value.filter(p => p.category === category)
// }

// export const getRelatedProducts = (productId, category, limit = 4) => {
//   return products.value
//     .filter(p => p.id !== productId && p.category === category)
//     .slice(0, limit)
// }

// export const getCategoryLabel = (category) => {
//   const categoryMap = {
//     'quan-ao': 'Quần áo',
//     'ao-khoac': 'Áo khoác',
//     'giay-dep': 'Giày dép',
//     'phu-kien': 'Phụ kiện'
//   }
//   return categoryMap[category] || category
// }

// export const formatPrice = (price) => price?.toLocaleString('vi-VN') ?? '0'

