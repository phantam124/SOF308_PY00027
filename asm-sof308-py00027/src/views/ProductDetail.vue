<template>
  <div class="product-detail-page">
    <!-- Main Content -->
    <main class="main-content">
      <div class="container">
        <!-- Breadcrumb -->
        <nav class="breadcrumb" aria-label="breadcrumb">
          <router-link to="/products" class="breadcrumb-item">Sản phẩm</router-link>
          <span class="breadcrumb-separator">/</span>
          <span class="breadcrumb-item active">{{ product?.name || 'Chi tiết sản phẩm' }}</span>
        </nav>

        <!-- Product Detail -->
        <div v-if="product" class="product-detail">
          <div class="product-images">
            <div class="main-image">
              <img
                :src="product.image"
                :alt="product.name"
                class="product-image"
                referrerpolicy="no-referrer"
                crossorigin="anonymous"
                loading="lazy"
                @error="onImgError"
              />
            </div>
          </div>

          <div class="product-info">
            <div class="product-header">
              <h1 class="product-title">{{ product.name }}</h1>
              <div class="product-category">
                <span class="category-badge">{{ getCategoryLabel(product.category) }}</span>
              </div>
            </div>

            <div class="product-price">
              <span class="price-amount">{{ formatPrice(product.price) }} VNĐ</span>
            </div>

            <div class="product-description">
              <h3>Mô tả sản phẩm</h3>
              <p>{{ product.description }}</p>
            </div>

            <div class="product-actions">
              <div class="quantity-selector">
                <label for="quantity">Số lượng:</label>
                <div class="quantity-controls">
                  <button 
                    @click="decreaseQuantity" 
                    :disabled="quantity <= 1"
                    class="quantity-btn"
                  >
                    -
                  </button>
                  <input
                    id="quantity"
                    v-model.number="quantity"
                    type="number"
                    min="1"
                    class="quantity-input"
                  />
                  <button 
                    @click="increaseQuantity" 
                    class="quantity-btn"
                  >
                    +
                  </button>
                </div>
              </div>

              <button class="add-to-cart-btn" @click="addToCart">
                <span class="cart-icon">🛒</span>
                Thêm vào giỏ hàng
              </button>
            </div>

            <div class="product-meta">
              <div class="meta-item">
                <span class="meta-label">Mã sản phẩm:</span>
                <span class="meta-value">#{{ product.id }}</span>
              </div>
              <div class="meta-item">
                <span class="meta-label">Danh mục:</span>
                <span class="meta-value">{{ getCategoryLabel(product.category) }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Loading State -->
        <div v-else-if="loading" class="loading-state">
          <div class="loading-spinner"></div>
          <p>Đang tải thông tin sản phẩm...</p>
        </div>

        <!-- Error State -->
        <div v-else class="error-state">
          <h2>Sản phẩm không tồn tại</h2>
          <p>Không thể tìm thấy sản phẩm với ID: {{ $route.params.id }}</p>
          <router-link to="/products" class="back-btn">
            ← Quay lại danh sách sản phẩm
          </router-link>
        </div>

        <!-- Related Products -->
        <div v-if="relatedProducts.length > 0" class="related-products">
          <h2 class="section-title">Sản phẩm liên quan</h2>
          <div class="related-grid">
            <div
              v-for="relatedProduct in relatedProducts"
              :key="relatedProduct.id"
              class="related-product-card"
              @click="viewProduct(relatedProduct)"
            >
              <img
                :src="relatedProduct.image"
                :alt="relatedProduct.name"
                class="related-product-image"
                referrerpolicy="no-referrer"
                crossorigin="anonymous"
                loading="lazy"
                @error="onImgError"
              />
              <div class="related-product-info">
                <h3 class="related-product-name">{{ relatedProduct.name }}</h3>
                <p class="related-product-price">{{ formatPrice(relatedProduct.price) }} VNĐ</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

// ====== Inject cartItems ======
const cartItems = inject('cartItems', ref([]))

// ====== Data sản phẩm (mẫu) ======
const allProducts = ref([
  // ===== Quần áo =====
  { id: 1,  category: 'quan-ao', name: 'Áo Thun Cao Cấp 2025', description: 'Cotton 100% thoáng mát, form vừa.', price: 259000, image: 'https://loremflickr.com/800/800/tshirt,clothes,cotton?lock=1' },
  { id: 2,  category: 'quan-ao', name: 'Áo Sơ Mi Oxford', description: 'Chống nhăn nhẹ, công sở lịch sự.', price: 379000, image: 'https://loremflickr.com/800/800/oxford,shirt,formal?lock=2' },
  { id: 3,  category: 'quan-ao', name: 'Quần Jeans Slim Fit', description: 'Co giãn tốt, bền màu.', price: 499000, image: 'https://loremflickr.com/800/800/jeans,denim,slim%20fit?lock=3' },
  { id: 4,  category: 'quan-ao', name: 'Váy Midi Dáng A', description: 'Nữ tính, dễ phối đồ.', price: 429000, image: 'https://loremflickr.com/800/800/midi,skirt,fashion?lock=4' },
  { id: 5,  category: 'quan-ao', name: 'Áo Polo Basic', description: 'Thoáng khí, phù hợp dạo phố.', price: 299000, image: 'https://loremflickr.com/800/800/polo,shirt,casual?lock=5' },
  { id: 6,  category: 'quan-ao', name: 'Quần Short Kaki', description: 'Mềm, thoải mái ngày hè.', price: 289000, image: 'https://loremflickr.com/800/800/shorts,khaki,men?lock=6' },
  { id: 7,  category: 'quan-ao', name: 'Áo Cardigan Len', description: 'Len mềm, giữ ấm tốt.', price: 389000, image: 'https://loremflickr.com/800/800/cardigan,knitwear,sweater?lock=7' },
  { id: 8,  category: 'quan-ao', name: 'Áo Blazer Basic', description: 'Phom chuẩn, lên dáng đẹp.', price: 659000, image: 'https://loremflickr.com/800/800/blazer,jacket,minimal?lock=8' },
  { id: 9,  category: 'quan-ao', name: 'Quần Tây Công Sở', description: 'Lịch sự, dễ phối áo sơ mi.', price: 479000, image: 'https://loremflickr.com/800/800/trousers,dress%20pants,office?lock=9' },
  { id: 10, category: 'quan-ao', name: 'Áo Thun Oversize', description: 'Form rộng, street style.', price: 269000, image: 'https://loremflickr.com/800/800/oversized,tshirt,streetwear?lock=10' },

  // ===== Áo khoác =====
  { id: 11, category: 'ao-khoac', name: 'Áo Khoác Hoodie', description: 'Nỉ dày dặn, ấm áp.', price: 459000, image: 'https://loremflickr.com/800/800/hoodie,sweatshirt?lock=11' },
  { id: 12, category: 'ao-khoac', name: 'Áo Khoác Denim', description: 'Denim dày, cá tính.', price: 549000, image: 'https://loremflickr.com/800/800/denim,jacket?lock=12' },
  { id: 13, category: 'ao-khoac', name: 'Áo Khoác Bomber', description: 'Phong cách năng động.', price: 599000, image: 'https://loremflickr.com/800/800/bomber,jacket?lock=13' },
  { id: 14, category: 'ao-khoac', name: 'Áo Khoác Puffer', description: 'Siêu ấm, chống gió.', price: 899000, image: 'https://loremflickr.com/800/800/puffer,jacket,winter?lock=14' },
  { id: 15, category: 'ao-khoac', name: 'Áo Khoác Trench', description: 'Thanh lịch, đi mưa nhẹ.', price: 1199000, image: 'https://loremflickr.com/800/800/trench,coat,beige?lock=15' },
  { id: 16, category: 'ao-khoac', name: 'Áo Khoác Da', description: 'Cá tính, bền bỉ.', price: 1499000, image: 'https://loremflickr.com/800/800/leather,jacket?lock=16' },
  { id: 17, category: 'ao-khoac', name: 'Áo Khoác Dạ', description: 'Giữ ấm tốt, sang trọng.', price: 1299000, image: 'https://loremflickr.com/800/800/wool,coat?lock=17' },
  { id: 18, category: 'ao-khoac', name: 'Áo Khoác Windbreaker', description: 'Chống gió, nhẹ.', price: 649000, image: 'https://loremflickr.com/800/800/windbreaker,jacket,lightweight?lock=18' },

  // ===== Giày dép =====
  { id: 19, category: 'giay-dep', name: 'Giày Sneaker Trắng', description: 'Tối giản, dễ phối.', price: 699000, image: 'https://loremflickr.com/800/800/sneakers,white,minimal?lock=19' },
  { id: 20, category: 'giay-dep', name: 'Giày Chạy Bộ ProRun', description: 'Êm chân, hỗ trợ vận động.', price: 1199000, image: 'https://loremflickr.com/800/800/running,shoes,sport?lock=20' },
  { id: 21, category: 'giay-dep', name: 'Giày Lười Da Loafer', description: 'Thanh lịch, tiện dụng.', price: 949000, image: 'https://loremflickr.com/800/800/loafer,leather,shoes?lock=21' },
  { id: 22, category: 'giay-dep', name: 'Sandal Quai Ngang', description: 'Nhẹ nhàng, thoáng mát.', price: 259000, image: 'https://loremflickr.com/800/800/sandals,strap?lock=22' },
  { id: 23, category: 'giay-dep', name: 'Boots Da Cổ Lửng', description: 'Cứng cáp, mùa lạnh.', price: 1499000, image: 'https://loremflickr.com/800/800/boots,ankle,leather?lock=23' },
  { id: 24, category: 'giay-dep', name: 'Giày Cao Gót Classic', description: 'Tối giản, tôn dáng.', price: 799000, image: 'https://loremflickr.com/800/800/high,heels,classic?lock=24' },
  { id: 25, category: 'giay-dep', name: 'Dép Slides Daily', description: 'Êm chân, chống trượt.', price: 159000, image: 'https://loremflickr.com/800/800/slides,sandals?lock=25' },
  { id: 26, category: 'giay-dep', name: 'Giày Thể Thao Retro', description: 'Phong cách cổ điển.', price: 889000, image: 'https://loremflickr.com/800/800/retro,sneakers?lock=26' },
  { id: 27, category: 'giay-dep', name: 'Giày Tây Derby', description: 'Da thật, lịch lãm.', price: 1299000, image: 'https://loremflickr.com/800/800/derby,shoes,leather?lock=27' },
  { id: 28, category: 'giay-dep', name: 'Giày Sneaker Chunky', description: 'Đế dày xu hướng.', price: 999000, image: 'https://loremflickr.com/800/800/chunky,sneakers,fashion?lock=28' },

  // ===== Phụ kiện =====
  { id: 29, category: 'phu-kien', name: 'Thắt Lưng Da', description: 'Da thật, bền bỉ.', price: 349000, image: 'https://loremflickr.com/800/800/leather,belt,accessory?lock=29' },
  { id: 30, category: 'phu-kien', name: 'Mũ Lưỡi Trai', description: 'Chống nắng, thời trang.', price: 159000, image: 'https://loremflickr.com/800/800/baseball,cap,hat?lock=30' },
  { id: 31, category: 'phu-kien', name: 'Kính Mát UV400', description: 'Chống tia UV, nhẹ.', price: 399000, image: 'https://loremflickr.com/800/800/sunglasses,uv,fashion?lock=31' },
  { id: 32, category: 'phu-kien', name: 'Ví Da Mini', description: 'Gọn, nhiều ngăn.', price: 299000, image: 'https://loremflickr.com/800/800/leather,wallet,minimal?lock=32' },
  { id: 33, category: 'phu-kien', name: 'Khăn Choàng Len', description: 'Giữ ấm, mềm mại.', price: 259000, image: 'https://loremflickr.com/800/800/scarf,knit,winter?lock=33' },
  { id: 34, category: 'phu-kien', name: 'Vớ Cotton 5 Đôi', description: 'Thoáng khí, êm ái.', price: 119000, image: 'https://loremflickr.com/800/800/socks,cotton?lock=34' },
  { id: 35, category: 'phu-kien', name: 'Nón Beanie Len', description: 'Giữ ấm mùa đông.', price: 179000, image: 'https://loremflickr.com/800/800/beanie,hat,knit?lock=35' },
  { id: 36, category: 'phu-kien', name: 'Balo Du Lịch', description: 'Bền bỉ, nhiều ngăn.', price: 450000, image: 'https://loremflickr.com/800/800/backpack,travel?lock=36' },
  { id: 37, category: 'phu-kien', name: 'Đồng Hồ Quartz', description: 'Thiết kế tối giản.', price: 899000, image: 'https://loremflickr.com/800/800/watch,quartz,minimal?lock=37' },
  { id: 38, category: 'phu-kien', name: 'Túi Tote Canvas', description: 'Nhẹ, thân thiện môi trường.', price: 189000, image: 'https://loremflickr.com/800/800/tote,bag,canvas?lock=38' },
])

// ====== State ======
const loading = ref(true)
const quantity = ref(1)

// ====== Computed ======
const productId = computed(() => parseInt(route.params.id))
const product = computed(() => allProducts.value.find(p => p.id === productId.value))

const relatedProducts = computed(() => {
  if (!product.value) return []
  return allProducts.value
    .filter(p => p.id !== product.value.id && p.category === product.value.category)
    .slice(0, 4)
})

// ====== Methods ======
const getCategoryLabel = (category) => {
  const categoryMap = {
    'quan-ao': 'Quần áo',
    'ao-khoac': 'Áo khoác',
    'giay-dep': 'Giày dép',
    'phu-kien': 'Phụ kiện'
  }
  return categoryMap[category] || category
}

const formatPrice = (price) => price?.toLocaleString('vi-VN') ?? '0'

const onImgError = (event) => {
  const txt = encodeURIComponent(product.value?.name || 'No Image')
  event.target.src = `https://placehold.co/800x800?text=${txt}`
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const increaseQuantity = () => {
  quantity.value++
}

const addToCart = () => {
  console.log('🛒 addToCart được gọi!')
  console.log('Sản phẩm:', product.value)
  console.log('Số lượng:', quantity.value)
  console.log('CartItems trước khi thêm:', cartItems.value)
  
  if (!product.value) {
    console.error('❌ Không có sản phẩm để thêm vào giỏ hàng')
    alert('Không thể thêm sản phẩm vào giỏ hàng!')
    return
  }
  
  const existing = cartItems.value.find(item => item.id === product.value.id)
  
  if (existing) {
    existing.quantity = (existing.quantity || 0) + quantity.value
    console.log('✅ Cập nhật số lượng sản phẩm đã có:', existing)
  } else {
    const newItem = { ...product.value, quantity: quantity.value }
    cartItems.value.push(newItem)
    console.log('✅ Thêm sản phẩm mới vào giỏ hàng:', newItem)
  }
  
  console.log('CartItems sau khi thêm:', cartItems.value)
  alert(`Đã thêm ${quantity.value} ${product.value.name} vào giỏ hàng!`)
}

const viewProduct = (relatedProduct) => {
  router.push(`/product/${relatedProduct.id}`)
}

// ====== Lifecycle ======
onMounted(() => {
  // Simulate loading
  setTimeout(() => {
    loading.value = false
  }, 500)
})
</script>

<style scoped>
.product-detail-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

/* Breadcrumb */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
  font-size: 0.9rem;
}

.breadcrumb-item {
  color: #6c5ce7;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb-item:hover {
  color: #5649c0;
}

.breadcrumb-item.active {
  color: #636e72;
  cursor: default;
}

.breadcrumb-separator {
  color: #b2bec3;
}

/* Product Detail */
.product-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  margin-bottom: 4rem;
}

.product-images {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.main-image {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(108, 92, 231, 0.15);
}

.product-image {
  width: 100%;
  height: auto;
  display: block;
  background: #f8f8ff;
}

.product-info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.product-header {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.product-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #2d3436;
  line-height: 1.2;
  margin: 0;
}

.category-badge {
  display: inline-block;
  background: linear-gradient(135deg, #6c5ce7, #a29bfe);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.9rem;
  font-weight: 600;
  align-self: flex-start;
}

.product-price {
  margin: 1rem 0;
}

.price-amount {
  font-size: 2rem;
  font-weight: 800;
  color: #6c5ce7;
}

.product-description h3 {
  font-size: 1.2rem;
  font-weight: 700;
  color: #2d3436;
  margin-bottom: 0.5rem;
}

.product-description p {
  color: #636e72;
  line-height: 1.6;
  margin: 0;
}

.product-actions {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1.5rem;
  background: #f8f9ff;
  border-radius: 12px;
  border: 1px solid #e9e5ff;
}

.quantity-selector {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.quantity-selector label {
  font-weight: 600;
  color: #3f3d56;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.quantity-btn {
  width: 40px;
  height: 40px;
  border: 1px solid #e9e5ff;
  background: white;
  color: #6c5ce7;
  font-size: 1.2rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.quantity-btn:hover:not(:disabled) {
  background: #6c5ce7;
  color: white;
  border-color: #6c5ce7;
}

.quantity-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.quantity-input {
  width: 80px;
  height: 40px;
  text-align: center;
  border: 1px solid #e9e5ff;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
}

.add-to-cart-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #6c5ce7, #a29bfe);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 6px 20px rgba(108, 92, 231, 0.3);
}

.add-to-cart-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(108, 92, 231, 0.4);
}

.cart-icon {
  font-size: 1.2rem;
}

.product-meta {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1rem;
  background: #f8f9ff;
  border-radius: 8px;
  border: 1px solid #e9e5ff;
}

.meta-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.meta-label {
  font-weight: 600;
  color: #636e72;
}

.meta-value {
  color: #2d3436;
  font-weight: 500;
}

/* Loading State */
.loading-state {
  text-align: center;
  padding: 4rem 2rem;
}

.loading-spinner {
  width: 50px;
  height: 50px;
  border: 4px solid #e9e5ff;
  border-top: 4px solid #6c5ce7;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Error State */
.error-state {
  text-align: center;
  padding: 4rem 2rem;
}

.error-state h2 {
  color: #e74c3c;
  margin-bottom: 1rem;
}

.error-state p {
  color: #636e72;
  margin-bottom: 2rem;
}

.back-btn {
  display: inline-block;
  background: #6c5ce7;
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  transition: background 0.2s ease;
}

.back-btn:hover {
  background: #5649c0;
}

/* Related Products */
.related-products {
  margin-top: 4rem;
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: #2d3436;
  margin-bottom: 2rem;
  text-align: center;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.related-product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(108, 92, 231, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.related-product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(108, 92, 231, 0.2);
}

.related-product-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  background: #f8f8ff;
}

.related-product-info {
  padding: 1rem;
  width: 100%;
}

.related-product-name {
  font-size: 1rem;
  font-weight: 600;
  color: #2d3436;
  margin: 0 0 0.5rem 0;
  line-height: 1.3;
}

.related-product-price {
  font-size: 0.9rem;
  font-weight: 700;
  color: #6c5ce7;
  margin: 0;
}

/* Responsive */
@media (max-width: 900px) {
  .product-detail {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .product-title {
    font-size: 2rem;
  }
  
  .price-amount {
    font-size: 1.5rem;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  .product-title {
    font-size: 1.8rem;
  }
  
  .related-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
}
</style>