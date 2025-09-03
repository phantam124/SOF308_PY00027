<template>
  <div class="product-page">
    <!-- Main Content -->
    <main class="main-content">
      <section class="shop-container">
        <h1 class="page-title">Danh Sách Sản Phẩm</h1>

        <!-- Bộ lọc -->
        <div class="filters">
          <!-- Danh mục -->
          <div class="filter-bar" role="tablist" aria-label="Bộ lọc danh mục">
            <button
              class="chip"
              :class="{ active: selectedCategory === 'ALL' }"
              @click="selectedCategory = 'ALL'"
              role="tab"
            >
              Tất cả
            </button>
            <button
              v-for="cat in categories"
              :key="cat.value"
              class="chip"
              :class="{ active: selectedCategory === cat.value }"
              @click="selectedCategory = cat.value"
              role="tab"
            >
              {{ cat.label }}
            </button>
          </div>

          <!-- Tìm kiếm + Giá (select) -->
          <div class="toolbar">
            <div class="search">
              <input
                v-model.trim="searchQuery"
                type="text"
                class="search-input"
                placeholder="Tìm theo tên sản phẩm..."
                aria-label="Tìm theo tên"
              />
            </div>

            <div class="price-filter" aria-label="Khoảng giá">
              <span class="price-label">Giá:</span>
              <select v-model="selectedPriceRange" class="price-select">
                <option v-for="r in priceRanges" :key="r.value" :value="r.value">
                  {{ r.label }}
                </option>
              </select>
              <button class="clear-btn" @click="resetFilters">Xóa bộ lọc</button>
            </div>
          </div>
        </div>

        <div class="products-grid">
          <ProductItem
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            @add-to-cart="addToCart"
            @view-detail="viewProductDetail"
          />
        </div>

        <!-- Nếu không có sản phẩm nào -->
        <div v-if="filteredProducts.length === 0" class="no-products">
          <p>Không tìm thấy sản phẩm nào phù hợp với bộ lọc.</p>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, inject, computed } from 'vue'
import { useRouter } from 'vue-router'
import ProductItem from '@/components/Blog/ProductItem.vue'

const router = useRouter()

const categories = [
  { value: 'quan-ao', label: 'Quần áo' },
  { value: 'ao-khoac', label: 'Áo khoác' },
  { value: 'giay-dep', label: 'Giày dép' },
  { value: 'phu-kien', label: 'Phụ kiện' },
]

const priceRanges = [
  { value: 'ALL', label: 'Tất cả', min: 0, max: Number.POSITIVE_INFINITY },
  { value: 'LT200', label: 'Dưới 200.000₫', min: 0, max: 200000 },
  { value: '200-500', label: '200.000₫ - 500.000₫', min: 200000, max: 500000 },
  { value: '500-1000', label: '500.000₫ - 1.000.000₫', min: 500000, max: 1000000 },
  { value: '1000-2000', label: '1.000.000₫ - 2.000.000₫', min: 1000000, max: 2000000 },
  { value: 'GT2000', label: 'Trên 2.000.000₫', min: 2000000, max: Number.POSITIVE_INFINITY },
]

// Dữ liệu sản phẩm đầy đủ
const products = ref([
  // ===== Quần áo =====
  { id: 1,  category: 'quan-ao', name: 'Áo Thun Cao Cấp 2025', description: 'Cotton 100% thoáng mát, form vừa.', price: 259000, image: 'img/685b2783dbb579c3b3c13afb5385a514.webp' },
  { id: 2,  category: 'quan-ao', name: 'Áo Sơ Mi Oxford', description: 'Chống nhăn nhẹ, công sở lịch sự.', price: 379000, image: 'img/den-7.jpg' },
  { id: 3,  category: 'quan-ao', name: 'Quần Jeans Slim Fit', description: 'Co giãn tốt, bền màu.', price: 499000, image: 'img/quan-jean-nam-aristino-slim-fit-ajn00203__9__c4301d0ae14a4e94a6375805526587be.jpg' },
  { id: 4,  category: 'quan-ao', name: 'Váy Midi Dáng A', description: 'Nữ tính, dễ phối đồ.', price: 429000, image: 'img/22acoe001h_-_22aale013t_-_22acve033h.4_afdf8c34cce649ba9f264ebc248859a1_master.jpg' },
  { id: 5,  category: 'quan-ao', name: 'Áo Polo Basic', description: 'Thoáng khí, phù hợp dạo phố.', price: 299000, image: 'img/o1cn01d3himc1uoop9i6jlw6664425.webp' },
  { id: 6,  category: 'quan-ao', name: 'Quần Short Kaki', description: 'Mềm, thoải mái ngày hè.', price: 289000, image: 'img/o1cn01dkip5g2l7v8xkyvh62708996.webp' },
  { id: 7,  category: 'quan-ao', name: 'Áo Cardigan Len', description: 'Len mềm, giữ ấm tốt.', price: 389000, image: 'img/123.webp' },
  { id: 8,  category: 'quan-ao', name: 'Áo Blazer Basic', description: 'Phom chuẩn, lên dáng đẹp.', price: 659000, image: 'img/AW24---saint_20laurent---797224Y7G701480.webp' },
  { id: 9,  category: 'quan-ao', name: 'Quần Tây Công Sở', description: 'Lịch sự, dễ phối áo sơ mi.', price: 479000, image: 'img/shopping.avif' },
  { id: 10, category: 'quan-ao', name: 'Áo Thun Oversize', description: 'Form rộng, street style.', price: 269000, image: 'img/s-l1600.webp' },

  // ===== Áo khoác =====
  { id: 11, category: 'ao-khoac', name: 'Áo Khoác Hoodie', description: 'Nỉ dày dặn, ấm áp.', price: 459000, image: 'img/BSX1521W.jpg' },
  { id: 12, category: 'ao-khoac', name: 'Áo Khoác Denim', description: 'Denim dày, cá tính.', price: 549000, image: 'img/Xanh-7.jpg' },
  { id: 13, category: 'ao-khoac', name: 'Áo Khoác Bomber', description: 'Phong cách năng động.', price: 599000, image: 'img/SS25---WOOLRICH---CFWOOU1151MRUT31073989.webp' },
  { id: 14, category: 'ao-khoac', name: 'Áo Khoác Puffer', description: 'Siêu ấm, chống gió.', price: 899000, image: 'img/6596c4a8a51346438dd6d6a4c5a394c0.webp' },
  { id: 15, category: 'ao-khoac', name: 'Áo Khoác Trench', description: 'Thanh lịch, đi mưa nhẹ.', price: 1199000, image: 'img/shopping.avif' },
  { id: 16, category: 'ao-khoac', name: 'Áo Khoác Da', description: 'Cá tính, bền bỉ.', price: 1499000, image: 'img/tải xuống.webp' },
  { id: 17, category: 'ao-khoac', name: 'Áo Khoác Dạ', description: 'Giữ ấm tốt, sang trọng.', price: 1299000, image: 'img/tải xuống (1).webp' },
  { id: 18, category: 'ao-khoac', name: 'Áo Khoác Windbreaker', description: 'Chống gió, nhẹ.', price: 649000, image: 'img/shopping (1).webp' },

  // ===== Giày dép =====
  { id: 19, category: 'giay-dep', name: 'Giày Sneaker Trắng', description: 'Tối giản, dễ phối.', price: 699000, image: 'img/shopping (2).webp' },
  { id: 20, category: 'giay-dep', name: 'Giày Chạy Bộ ProRun', description: 'Êm chân, hỗ trợ vận động.', price: 1199000, image: 'img/shopping (3).webp' },
  { id: 21, category: 'giay-dep', name: 'Giày Lười Da Loafer', description: 'Thanh lịch, tiện dụng.', price: 949000, image: 'img/tải xuống (2).webp' },
  { id: 22, category: 'giay-dep', name: 'Sandal Quai Ngang', description: 'Nhẹ nhàng, thoáng mát.', price: 259000, image: 'img/12.avif' },
  { id: 23, category: 'giay-dep', name: 'Boots Da Cổ Lửng', description: 'Cứng cáp, mùa lạnh.', price: 1499000, image: 'img/1.webp' },
  { id: 24, category: 'giay-dep', name: 'Giày Cao Gót Classic', description: 'Tối giản, tôn dáng.', price: 799000, image: 'img/giaycaogot.webp' },
  { id: 25, category: 'giay-dep', name: 'Dép Slides Daily', description: 'Êm chân, chống trượt.', price: 159000, image: 'img/23.webp' },
  { id: 26, category: 'giay-dep', name: 'Giày Thể Thao Retro', description: 'Phong cách cổ điển.', price: 889000, image: 'img/34.webp' },
  { id: 27, category: 'giay-dep', name: 'Giày Tây Derby', description: 'Da thật, lịch lãm.', price: 1299000, image: 'img/45.webp' },
  { id: 28, category: 'giay-dep', name: 'Giày Sneaker Chunky', description: 'Đế dày xu hướng.', price: 999000, image: 'img/tải xuống.jpg' },

  // ===== Phụ kiện =====
  { id: 29, category: 'phu-kien', name: 'Thắt Lưng Da', description: 'Da thật, bền bỉ.', price: 349000, image: 'img/thatlung.webp' },
  { id: 30, category: 'phu-kien', name: 'Mũ Lưỡi Trai', description: 'Chống nắng, thời trang.', price: 159000, image: 'img/tải xuống (3).webp' },
  { id: 31, category: 'phu-kien', name: 'Kính Mát UV400', description: 'Chống tia UV, nhẹ.', price: 399000, image: 'img/shopping (4).webp' },
  { id: 32, category: 'phu-kien', name: 'Ví Da Mini', description: 'Gọn, nhiều ngăn.', price: 299000, image: 'img/shopping (5).webp' },
  { id: 33, category: 'phu-kien', name: 'Khăn Choàng Len', description: 'Giữ ấm, mềm mại.', price: 259000, image: 'img/tải xuống (1).jpg' },
  { id: 34, category: 'phu-kien', name: 'Vớ Cotton 5 Đôi', description: 'Thoáng khí, êm ái.', price: 119000, image: 'img/tải xuống (2).jpg' },
  { id: 35, category: 'phu-kien', name: 'Nón Beanie Len', description: 'Giữ ấm mùa đông.', price: 179000, image: 'img/shopping (6).webp' },
  { id: 36, category: 'phu-kien', name: 'Balo Du Lịch', description: 'Bền bỉ, nhiều ngăn.', price: 450000, image: 'img/shopping (1).avif' },
  { id: 37, category: 'phu-kien', name: 'Đồng Hồ Quartz', description: 'Thiết kế tối giản.', price: 899000, image: 'img/shopping (2).avif' },
  { id: 38, category: 'phu-kien', name: 'Túi Tote Canvas', description: 'Nhẹ, thân thiện môi trường.', price: 189000, image: 'img/shopping.avif' },
])

// ====== Bộ lọc state ======
const selectedCategory = ref('ALL')
const searchQuery = ref('')
const selectedPriceRange = ref('ALL')

// ====== Tính toán danh sách sau lọc ======
const filteredProducts = computed(() => {
  const q = (searchQuery.value || '').toLowerCase()
  const range = priceRanges.find(r => r.value === selectedPriceRange.value) || priceRanges[0]

  return products.value
    .filter(p => selectedCategory.value === 'ALL' ? true : p.category === selectedCategory.value)
    .filter(p => p.price >= range.min && p.price <= range.max)
    .filter(p => (q ? p.name.toLowerCase().includes(q) : true))
})

// ====== Giỏ hàng ======
const cartItems = inject('cartItems', ref([]))
const addToCart = (product) => {
  const qty = Number(product?.quantity) > 0 ? Number(product.quantity) : 1
  const existing = cartItems.value.find(item => item.id === product.id)
  if (existing) {
    existing.quantity = (existing.quantity || 0) + qty
  } else {
    cartItems.value.push({ ...product, quantity: qty })
  }
  console.log('Cart items updated:', cartItems.value)
}

// ====== Xem chi tiết sản phẩm ======
const viewProductDetail = (product) => {
  router.push(`/product/${product.id}`)
}

// ====== Helpers ======
const resetFilters = () => {
  selectedCategory.value = 'ALL'
  searchQuery.value = ''
  selectedPriceRange.value = 'ALL'
}
</script>

<style scoped>
.product-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}

.shop-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.page-title {
  margin: 1rem 0 1rem;
  text-align: center;
  font-size: 2.5rem;
  font-weight: 800;
  color: #6c5ce7;
  position: relative;
  display: inline-block;
  left: 50%;
  transform: translateX(-50%);
}
.page-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 100%;
  height: 4px;
  background: linear-gradient(90deg, #6c5ce7, #a29bfe);
  border-radius: 2px;
}

/* ===== Filters ===== */
.filters { margin-top: .5rem; }
.filter-bar {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  justify-content: center;
}
.chip {
  padding: 0.5rem 0.9rem;
  border: 1px solid #e9e5ff;
  border-radius: 999px;
  background: #fff;
  color: #6c5ce7;
  cursor: pointer;
  font-weight: 600;
  transition: all .2s ease;
}
.chip:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 14px rgba(108, 92, 231, .15);
}
.chip.active {
  background: #6c5ce7;
  color: #fff;
  border-color: #6c5ce7;
  box-shadow: 0 6px 14px rgba(108, 92, 231, .25);
}

.toolbar {
  margin-top: 1rem;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: center;
}
.search { display: flex; }
.search-input {
  width: 100%;
  padding: .75rem 1rem;
  border: 1px solid #e9e5ff;
  border-radius: 12px;
  outline: none;
  transition: box-shadow .2s ease, border-color .2s ease;
}
.search-input:focus {
  border-color: #6c5ce7;
  box-shadow: 0 0 0 4px rgba(108, 92, 231, .15);
}

.price-filter {
  display: flex;
  align-items: center;
  gap: .6rem;
  flex-wrap: wrap;
  justify-content: flex-end;
}
.price-label { font-weight: 600; color: #3f3d56; }
.price-select {
  padding: .55rem .9rem;
  border: 1px solid #e9e5ff;
  border-radius: 10px;
  background: #fff;
  outline: none;
  min-width: 210px;
  transition: box-shadow .2s ease, border-color .2s ease;
}
.price-select:focus {
  border-color: #6c5ce7;
  box-shadow: 0 0 0 4px rgba(108, 92, 231, .12);
}

.clear-btn {
  background: transparent;
  border: 1px dashed #cfcafc;
  color: #6c5ce7;
  padding: .5rem .8rem;
  border-radius: 10px;
  cursor: pointer;
}
.clear-btn:hover { background: #f6f5ff; }

/* ===== Grid ===== */
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2rem;
  margin-top: 1.25rem;
}

.no-products {
  text-align: center;
  padding: 2rem;
  color: #636e72;
  font-size: 1.1rem;
}

@media (max-width: 900px) {
  .toolbar { grid-template-columns: 1fr; }
  .price-filter { justify-content: flex-start; }
}
@media (max-width: 768px) {
  .shop-container { padding: 1rem; }
  .page-title { font-size: 2rem; margin-bottom: 1rem; }
  .products-grid { grid-template-columns: 1fr; }
}
</style>
