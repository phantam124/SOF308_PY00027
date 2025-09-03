<template>
  <article class="product-card">
    <div class="product-content">
      <div class="product-image-container" @click="viewDetail">
        <img
          :src="imgSrc"
          :alt="product.name"
          class="product-image"
          referrerpolicy="no-referrer"
          crossorigin="anonymous"
          loading="lazy"
          @error="onImgError"
        />
        <div class="view-detail-overlay">
          <span class="view-detail-text">Xem chi tiết</span>
        </div>
      </div>
      <h2 class="product-title" @click="viewDetail">{{ product.name }}</h2>
      <p class="product-description">{{ product.description }}</p>
      <div class="product-footer">
        <span class="product-price">{{ formatPrice(product.price) }} VNĐ</span>
        <button class="add-to-cart" @click="addToCart">Thêm vào giỏ hàng →</button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const emits = defineEmits(['add-to-cart', 'view-detail'])

const formatPrice = (price) => price?.toLocaleString('vi-VN') ?? '0'

// Xử lý ảnh fallback
const imgSrc = ref(props.product?.image || '')
const onImgError = () => {
  const txt = encodeURIComponent(props.product?.name || 'No Image')
  imgSrc.value = `https://placehold.co/800x800?text=${txt}`
}
watch(() => props.product?.image, (val) => { imgSrc.value = val || '' })

// Thêm vào giỏ hàng (cần login)
const addToCart = () => {
  let user = null
  try {
    user = JSON.parse(localStorage.getItem('user'))
  } catch (e) {
    user = null
  }

  if (!user) {
    alert('Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng!')
    // Nếu muốn tự động chuyển hướng:
    window.location.href = '/login'
    return
  }

  emits('add-to-cart', { ...props.product, quantity: 1 })
  alert(`Đã thêm ${props.product.name} vào giỏ hàng!`)
}

// Xem chi tiết
const viewDetail = () => {
  emits('view-detail', props.product)
}
</script>


<style scoped>
.product-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(108, 92, 231, 0.15);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(108, 92, 231, 0.25);
}

.product-content {
  padding: 1.5rem;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.product-image-container {
  position: relative;
  cursor: pointer;
  margin-bottom: 1rem;
  border-radius: 8px;
  overflow: hidden;
  width: 100%;
  height: 350px; /* 👈 cố định chiều cao */
}

.product-image {
  width: 100%;
  height: 100%;   /* 👈 luôn bằng container */
  object-fit: cover; /* ảnh fill đầy, cắt phần thừa */
  background: #f8f8ff;
  transition: transform 0.3s ease;
}


.product-image {
  width: 100%;
  max-height: 350px;
  object-fit: cover;
  background: #f8f8ff; /* nhẹ nhàng khi chờ load */
  transition: transform 0.3s ease;
}

.view-detail-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(108, 92, 231, 0.8);
  display: flex;
  min-height: 370px;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.view-detail-text {
  color: white;
  font-weight: 600;
  font-size: 1rem;
}

.product-image-container:hover .product-image {
  transform: scale(1.05);
}

.product-image-container:hover .view-detail-overlay {
  opacity: 1;
}

.product-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  color: #2d3436;
  cursor: pointer;
  transition: color 0.2s ease;
}

.product-title:hover {
  color: #6c5ce7;
}

.product-description {
  color: #636e72;
  margin-bottom: 1.5rem;
  flex-grow: 1;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-price {
  font-size: 1.1rem;
  font-weight: 700;
  color: #6c5ce7;
}

.add-to-cart {
  background: #6c5ce7;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}

.add-to-cart:hover {
  background: #5649c0;
  transform: translateX(3px);
}
</style>
