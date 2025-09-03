<template>
  <div v-if="$route.path.startsWith('/admin')">
    <!-- Khu admin nếu cần cũng có thể bọc flex giống bên dưới -->
    <router-view />
  </div>

  <div v-else class="app-default">
    <Navbar />
    <main class="main-content">
      <router-view @login-success="handleLoginSuccess" />
    </main>
    <!-- Không dùng fixed; để component Footer bình thường -->
    <Footer class="app-footer" />
  </div>
</template>

<script setup>
import Navbar from '@/components/Layout/Navbar.vue';
import Footer from '@/components/Layout/Footer.vue';
import { ref, provide } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();

const cartItems = ref([]);
provide('cartItems', cartItems);

const isLoggedIn = ref(false);
const currentUser = ref(null);
provide('isLoggedIn', isLoggedIn);
provide('currentUser', currentUser);

function handleLoginSuccess(user) {
  isLoggedIn.value = true;
  currentUser.value = user;
}
</script>

<style>
/* Bắt buộc để tính toán chiều cao chính xác, tránh khoảng trắng mặc định */
html, body, #app { height: 100%; margin: 0; }

/* Bọc layout mặc định bằng flex cột */
.app-default{
  min-height: 100dvh;      /* chiếm tối thiểu bằng chiều cao viewport */
  display: flex;
  flex-direction: column;
}

/* Vùng nội dung giãn ra chiếm khoảng trống, và đặt min-height ~700px
   để footer KHÔNG nhảy khi data còn ngắn */
.main-content{
  flex: 1 0 auto;
  min-height: 700px;       /* bạn chỉnh con số này theo ý (ví dụ 600/800px) */
}

/* Footer chỉ là phần tử cuối, không cần fixed */
.app-footer{
  flex: 0 0 auto;          /* ngăn footer bị co lại */
}
</style>
