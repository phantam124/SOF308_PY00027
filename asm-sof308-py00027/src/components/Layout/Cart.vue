<template>
  <section class="cart-container">
    <h1 class="page-title">Giỏ Hàng</h1>
    <div v-if="!cartItems" class="error-message">
      <p>Lỗi: Giỏ hàng không được tải. Vui lòng kiểm tra cấu hình provide/inject.</p>
    </div>
    <div v-else-if="cartItems.length === 0" class="empty-cart">
      <p>Giỏ hàng của bạn đang trống.</p>
      <router-link to="/products" class="shop-now">Xem sản phẩm</router-link>
    </div>
    <div v-else class="cart-content">
      <div class="cart-items">
        <div v-for="(item, index) in cartItems" :key="index" class="cart-item">
          <img :src="item.image" :alt="item.name" class="item-image" />
          <div class="item-details">
            <h3 class="item-name">{{ item.name }}</h3>
            <p class="item-price">{{ formatPrice(item.price) }} VNĐ</p>
            <div class="item-quantity">
              <button @click="updateQuantity(index, item.quantity - 1)" :disabled="item.quantity <= 1">-</button>
              <span>{{ item.quantity }}</span>
              <button @click="updateQuantity(index, item.quantity + 1)">+</button>
            </div>
          </div>
          <button class="remove-item" @click="removeItem(index)">Xóa</button>
        </div>
      </div>
      <div class="cart-summary">
        <h3>Tổng cộng</h3>
        <p class="subtotal">{{ formatPrice(subtotal) }} VNĐ</p>
        <button class="checkout-button">Tiến hành thanh toán</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { inject, computed } from 'vue'
import { useRouter } from 'vue-router'

const cartItems = inject('cartItems', [])
const router = useRouter()

console.log('Cart.vue cartItems:', cartItems.value) // Debug

const formatPrice = (price) => {
  return price.toLocaleString('vi-VN')
}

const subtotal = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.price * item.quantity, 0)
})

const updateQuantity = (index, newQuantity) => {
  if (newQuantity >= 1) {
    cartItems.value[index].quantity = newQuantity
  }
}

const removeItem = (index) => {
  cartItems.value.splice(index, 1)
}
</script>

<style scoped>
.cart-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.page-title {
  margin: 1rem 0 2.5rem;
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

.error-message {
  text-align: center;
  padding: 2rem;
  color: #e74c3c;
  font-size: 1.2rem;
}

.empty-cart {
  text-align: center;
  padding: 2rem;
}

.empty-cart p {
  font-size: 1.2rem;
  color: #636e72;
  margin-bottom: 1.5rem;
}

.shop-now {
  background: #6c5ce7;
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: background 0.2s ease;
}

.shop-now:hover {
  background: #5649c0;
}

.cart-content {
  display: grid;
  grid-template-columns: 3fr 1fr;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item {
  display: flex;
  align-items: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(108, 92, 231, 0.15);
  padding: 1rem;
}

.item-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 8px;
  margin-right: 1rem;
}

.item-details {
  flex-grow: 1;
}

.item-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #2d3436;
  margin-bottom: 0.5rem;
}

.item-price {
  font-size: 1.1rem;
  font-weight: 700;
  color: #6c5ce7;
  margin-bottom: 0.5rem;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.item-quantity button {
  background: #6c5ce7;
  color: white;
  border: none;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  cursor: pointer;
  transition: background 0.2s ease;
}

.item-quantity button:disabled {
  background: #a29bfe;
  cursor: not-allowed;
}

.item-quantity button:hover:not(:disabled) {
  background: #5649c0;
}

.item-quantity span {
  font-size: 1rem;
  font-weight: 600;
  width: 30px;
  text-align: center;
}

.remove-item {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 50px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.remove-item:hover {
  background: #c0392b;
}

.cart-summary {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(108, 92, 231, 0.15);
  padding: 1.5rem;
  text-align: center;
}

.cart-summary h3 {
  font-size: 1.5rem;
  font-weight: 700;
  color: #2d3436;
  margin-bottom: 1rem;
}

.subtotal {
  font-size: 1.2rem;
  font-weight: 700;
  color: #6c5ce7;
  margin-bottom: 1.5rem;
}

.checkout-button {
  background: #6c5ce7;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: background 0.2s ease;
}

.checkout-button:hover {
  background: #5649c0;
}

@media (max-width: 768px) {
  .cart-container {
    padding: 1rem;
  }

  .page-title {
    font-size: 2rem;
  }

  .cart-content {
    grid-template-columns: 1fr;
  }

  .cart-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .item-image {
    width: 100%;
    height: 150px;
    margin-bottom: 1rem;
  }

  .remove-item {
    align-self: flex-end;
  }
}
</style>