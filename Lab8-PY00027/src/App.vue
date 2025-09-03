<script setup>
</script>

<template>
  <div class="app-container">
    <h1 class="title">MyBlog</h1>
    <nav class="navbar">
      <router-link to="/">Home</router-link>
      <router-link to="/blogs">Blogs</router-link>
      <router-link to="/profile">Profile</router-link>
      <router-link to="/dashboard">Dashboard</router-link>
      <router-link to="/login">Login</router-link>
    </nav>
    <hr />
    <router-view />
  </div>
</template>

<style scoped>
.app-container {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  max-width: 900px;
  margin: auto;
  padding: 20px;
}

.title {
  text-align: center;
  color: #42b883;
  margin-bottom: 10px;
}

.navbar {
  display: flex;
  justify-content: center;
  gap: 20px;
  background-color: #f8f9fa;
  padding: 10px 0;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.navbar a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: color 0.2s, transform 0.2s;
}

.navbar a:hover {
  color: #42b883;
  transform: translateY(-2px);
}
</style>
