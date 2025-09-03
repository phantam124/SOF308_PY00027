<template>
  <div>
    <h2>Danh sách Blog</h2>
    <ul>
      <li v-for="post in posts" :key="post.id">
        <router-link :to="{ name: 'BlogPost', params: { id: post.id } }">
          {{ post.title }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      posts: [
        { id: 1, title: 'Bài viết 1' },
        { id: 2, title: 'Bài viết 2' }
      ]
    };
  }
};
</script>
