<template>
  <aside class="sidebar">
    <div class="logo">
      <router-link to="/admin">
        <span class="logo-accent">A</span>dmin
      </router-link>
    </div>

    <nav class="nav-menu">
      <router-link to="/admin" class="nav-item" active-class="active">
        <i class="bi bi-bar-chart-fill"></i>
        <span>Thống kê</span>
      </router-link>

      <router-link to="/admin/products" class="nav-item" active-class="active">
        <i class="bi bi-box-seam-fill"></i>
        <span>Sản phẩm</span>
      </router-link>

      <router-link to="/admin/categories" class="nav-item" active-class="active">
        <i class="bi bi-tags-fill"></i>
        <span>Danh mục</span>
      </router-link>

      <router-link to="/admin/users" class="nav-item" active-class="active">
        <i class="bi bi-people-fill"></i>
        <span>Tài khoản</span>
      </router-link>

      <!-- Nút Đăng xuất -->
      <button type="button" class="nav-item nav-item-button" @click="handleLogout">
        <i class="bi bi-box-arrow-right"></i>
        <span>Đăng xuất</span>
      </button>
    </nav>
  </aside>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function handleLogout () {
  if (!confirm('Bạn muốn đăng xuất?')) return

  // Xóa thông tin đăng nhập (tuỳ dự án, bổ sung key bạn đang dùng)
  localStorage.removeItem('user')
  // localStorage.removeItem('token')
  // localStorage.removeItem('refreshToken')
  sessionStorage.clear()

  // Điều hướng về trang đăng nhập và chặn quay lại trang admin
  router.replace('/login')
}
</script>

<style scoped>
.sidebar {
  width: 250px;
  background-color: #0d1a49;
  padding: 2rem 1rem;
  color: white;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 5px rgba(0,0,0,0.1);
}
.logo {
  font-size: 1.8rem;
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
}
.logo a {
  color: white;
  text-decoration: none;
}
.logo-accent { color: #ff9800; }

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Áp dụng chung cho router-link và button */
.nav-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  color: #e0e0e0;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
}

/* Button để trông giống link menu */
.nav-item-button {
  width: 100%;
  background: transparent;
  border: none;
  text-align: left;
  font: inherit;        /* kế thừa font */
  color: inherit;       /* kế thừa màu */
}

.nav-item:hover,
.nav-item.active {
  background-color: #1a2754;
  color: #ff9800;
}

.nav-item i { font-size: 1.2rem; }
</style>
