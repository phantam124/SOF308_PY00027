<template>
  <div class="admin-layout">
    <AdminSidebar />
    <main class="admin-content">
      <header class="admin-header">
        <h1 class="page-title">{{ currentRouteName }}</h1>
        </header>
      <div class="content-wrapper">
        <router-view></router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import AdminSidebar from '@/components/Admin/AdminSidebar.vue';

const route = useRoute();
const currentRouteName = computed(() => {
  const name = route.name;
  switch (name) {
    case 'admin-dashboard':
      return 'Bảng điều khiển';
    case 'admin-products':
      return 'Quản lý Sản phẩm';
    case 'admin-categories':
      return 'Quản lý Danh mục';
    case 'admin-users':
      return 'Quản lý Tài khoản';
    default:
      return 'Trang quản trị';
  }
});
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background-color: #f0f2f5;
  color: #333;
}
.admin-content {
  flex-grow: 1;
  padding: 2rem;
  display: flex;
  flex-direction: column;
}
.admin-header {
  margin-bottom: 2rem;
  border-bottom: 1px solid #e0e0e0;
  padding-bottom: 1rem;
}
.page-title {
  font-size: 2rem;
  color: #0d1a49;
}
.content-wrapper {
  flex-grow: 1;
  background-color: #ffffff;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
</style>