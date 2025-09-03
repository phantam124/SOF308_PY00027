<template>
    <hr>
    <h1 style="color: blue; font-weight: bold;">Lab 5</h1>
    <h3>Bài 1</h3>
  <div class="p-5">
    <p>{{ message }}</p>
    <button class="btn btn-dark" @click="updateMessage">
      Thay đổi thông điệp
    </button>
  </div>
</template>
<script setup>
import { ref } from "vue";
const message = ref("Thông điệp ban đầu");
const updateMessage = () => {
  message.value = "Thông điệp đã được thay đổi!";
};
</script>
