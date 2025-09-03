<template>
  <div>
    <h2>Chi tiết bài viết ID: {{ id }}</h2>
    <p>Nội dung bài viết sẽ hiển thị ở đây.</p>
  </div>
</template>

<script>
export default {
  props: ['id']
};
</script>
