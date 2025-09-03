<template>
    <h3>Bài 2</h3>
  <div>
    <input v-model="userInput" placeholder="Nhập dữ liệu vào đây" />
    <p>Giá trị bạn nhập: {{ userInput }}</p>
  </div>
</template>
<script setup>
import { ref } from "vue";
const userInput = ref("FPL");
</script>
