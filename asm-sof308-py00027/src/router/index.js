import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import Login from '../views/Login.vue';
// import BlogDetail from '../views/BlogDetail.vue';
// import CreatePost from '../views/CreatePost.vue';
import Profile from '../views/Profile.vue';
import Product from '../views/Product.vue';
import ProductDetail from '../views/ProductDetail.vue';
import Cart from '@/components/Layout/Cart.vue';
import AdminLayout from '@/views/Admin/AdminLayout.vue';
import AdminDashboard from '@/views/Admin/AdminDashboard.vue';
import ProductManagement from '@/views/Admin/ProductManagement.vue';
import CategoryManagement from '@/views/Admin/CategoryManagement.vue';
import UserManagement from '@/views/Admin/UserManagement.vue';

// Khai báo và gộp tất cả các routes vào một mảng duy nhất
const routes = [
  // Các routes dành cho người dùng thông thường
  { path: '/', name: 'Home', component: Home },
  { path: '/login', name: 'Login', component: Login },
  { path: '/profile', name: 'Profile', component: Profile },
  { path: '/products', name: 'Product', component: Product },
  { path: '/product/:id', name: 'ProductDetail', component: ProductDetail },
  { path: '/cart', name: 'Cart', component: Cart },

  // Route gốc cho khu vực admin với children routes
  {
    path: '/admin',
    name: 'admin',
    component: AdminLayout,
    meta: { requiresAuth: true, requiresAdmin: true },
    children: [
      { path: '', name: 'admin-dashboard', component: AdminDashboard },
      { path: 'products', name: 'admin-products', component: ProductManagement },
      { path: 'categories', name: 'admin-categories', component: CategoryManagement },
      { path: 'users', name: 'admin-users', component: UserManagement },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes, // Sử dụng mảng routes đã được gộp
});

// Navigation Guard để kiểm tra quyền admin
router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (to.meta.requiresAdmin && (!user || user.role !== 'admin')) {
    console.warn('Truy cập bị từ chối: Cần quyền admin.');
    next({ name: 'Home' });
  } else {
    next();
  }
});

export default router;