<template>
  <div>
    <h2>Đăng nhập</h2>
    <button @click="login">Giả lập đăng nhập</button>
  </div>
</template>

<script>
import { setAuth } from '../router';

export default {
  methods: {
    login() {
      setAuth(true);
      this.$router.push({ name: 'Dashboard' });
    }
  }
};
</script>
