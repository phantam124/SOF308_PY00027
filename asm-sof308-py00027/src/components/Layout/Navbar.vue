<template>
  <header class="navbar">
    <div class="container">
      <router-link to="/" class="logo">
        <span class="logo-accent">S</span>HOP
      </router-link>
      
      <nav class="nav-links">
        <router-link to="/" class="nav-item" active-class="active">
          <span class="nav-text">Trang chủ</span>
          <span class="nav-underline"></span>
        </router-link>
        <router-link to="/products" class="nav-item" active-class="active">
          <span class="nav-text">Sản phẩm</span>
          <span class="nav-underline"></span>
        </router-link>
        <template v-if="!isLoggedIn">
          <router-link to="/login" class="nav-item" active-class="active">
          <span class="nav-text">Đăng nhập/Đăng ký</span>
          <span class="nav-underline"></span>
        </router-link>
        </template>
        <template v-else>
          <span class="nav-item" @click="handleLogout">Đăng xuất</span>
          <span class="nav-underline"></span>
          <!-- Profile chỉ hiển thị khi đã đăng nhập -->
          <router-link to="/profile" class="avatar" active-class="active">
            <div class="avatar-circle">
              <span class="avatar-initial">
                {{ currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'P' }}
              </span>
            </div>
          </router-link>
        </template>
        <router-link to="/cart" class="nav-item cart-link" active-class="active">
          <span class="cart-icon">🛒</span>
          <span class="cart-count" v-if="cartCount > 0">{{ cartCount }}</span>
          <span class="nav-underline"></span>
        </router-link>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { inject, computed } from 'vue'
import { useRouter } from 'vue-router'
const isLoggedIn = inject('isLoggedIn')
const currentUser = inject('currentUser')
const router = useRouter()

function handleLogout() {
  localStorage.removeItem('user')
  isLoggedIn.value = false
  currentUser.value = null
  router.push('/login')
}
// Inject cartItems từ context
const cartItems = inject('cartItems', [])

// Tính tổng số lượng sản phẩm trong giỏ hàng
const cartCount = computed(() => {
  return cartItems.value.reduce((total, item) => total + item.quantity, 0)
})
</script>

<style scoped>
.navbar {
  background: rgba(255, 255, 255, 0.98);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 1000;
  padding: 0;
  font-family: 'Segoe UI', system-ui, sans-serif;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 64px;
}

.logo {
  text-decoration: none;
  font-weight: 800;
  font-size: 1.8rem;
  letter-spacing: -0.5px;
  color: #222;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.logo-accent {
  color: #4361ee;
}

.logo:hover {
  transform: scale(1.02);
  opacity: 0.9;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-item {
  position: relative;
  text-decoration: none;
  color: #444;
  font-weight: 500;
  cursor: pointer;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  padding: 1.5rem 0;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.nav-text {
  position: relative;
  z-index: 2;
}

.nav-underline {
  position: absolute;
  bottom: 1.25rem;
  height: 2px;
  width: 0;
  background: #4361ee;
  transition: width 0.3s ease, opacity 0.3s ease;
  opacity: 0;
}

.nav-item:hover .nav-underline,
.nav-item.active .nav-underline {
  width: 100%;
  opacity: 1;
}

.nav-item:hover {
  color: #4361ee;
}

.nav-item.active {
  color: #4361ee;
  font-weight: 600;
}

.cart-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
}

.cart-icon {
  font-size: 1.2rem;
}

.cart-count {
  position: absolute;
  top: 0.7rem;
  right: -0.5rem;
  background: #4361ee;
  color: white;
  border-radius: 50%;
  width: 1.2rem;
  height: 1.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 600;
}

.avatar-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4361ee, #3a0ca3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  transition: all 0.3s ease;
}

.avatar:hover .avatar-circle {
  transform: scale(1.1);
  box-shadow: 0 4px 12px rgba(67, 97, 238, 0.3);
}

/* Responsive design */
@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }
  
  .nav-links {
    gap: 1.2rem;
  }
  
  .nav-item {
    font-size: 0.85rem;
    padding: 1.5rem 0;
  }
  
  .logo {
    font-size: 1.5rem;
  }
  
  .cart-count {
    top: 0.3rem;
    right: -0.3rem;
    width: 1rem;
    height: 1rem;
    font-size: 0.65rem;
  }
}
</style>