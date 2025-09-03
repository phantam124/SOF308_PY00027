<template>
  <div class="home-layout">
    <Banner />
    <div class="content-container">
      <main class="main-content">
        <ProductListing />
      </main>
      
    </div>
  </div>
</template>

<script setup>
import ProductListing from '@/components/Blog/ProductListing.vue';
import Banner from '@/components/Layout/Banner.vue';
</script>

<style scoped>
.home-layout {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.content-container {
  display: flex;
  gap: 30px;
  margin-top: 30px;
}

.main-content {
  flex: 2;
}

.sidebar {
  flex: 1;
  min-width: 300px;
}

.sidebar-widget {
  background: #f8f8f8;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 8px;
}

.sidebar-widget h3 {
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 1.2rem;
}

.sidebar-widget ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.sidebar-widget li {
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

.sidebar-widget li:last-child {
  border-bottom: none;
}

@media (max-width: 768px) {
  .content-container {
    flex-direction: column;
  }
  
  .sidebar {
    min-width: 100%;
  }
}
</style>