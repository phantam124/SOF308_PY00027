<script setup>
// import tamppt from './components/tamppt.vue';
import { ref } from 'vue';
import Bai3 from './components/Bai3.vue';
import Bai4 from './components/Bai4.vue';
import Bai1Lab5 from './components/Lab5/Bai1Lab5.vue';
import Bai2Lab5 from './components/Lab5/Bai2Lab5.vue';
import Bai3Lab5 from './components/Lab5/Bai3Lab5.vue';
import CreatePost from './components/Lab5/CreatePost.vue';
import PostList from './components/Lab5/PostList.vue';
import Bai1Lab6 from './components/Lab6/Bai1Lab6.vue';
import Bai2Lab6 from './components/Lab6/Bai2Lab6.vue';
import Bai3Lab6 from './components/Lab6/Bai3Lab6.vue';
import Bai4Lab6 from './components/Lab6/Bai4Lab6.vue';
import Bai1Lab7 from './components/Lab7/Bai1Lab7.vue';
import Bai2Lab7 from './components/Lab7/Bai2Lab7.vue';
import Bai3Lab7 from './components/Lab7/Bai3Lab7.vue';
import MainComponent from './components/Lab7/MainComponent.vue';
const posts = ref([]);
function addPost(post) {
  post.value.push(post)
}
</script>

<template>
  <main>
    <Bai3/>
    <Bai4/>
    <br>
    <Bai1Lab5/>
    <Bai2Lab5/>
    <Bai3Lab5/>
    <hr>
    <h1>Ứng dụng Blog nhỏ với Vue.js</h1>
   <CreatePost @add-post="addPost"/>
   <PostList :posts="posts"/>
   <hr>
   <h1 style="color: blue; font-weight: bold;">Lab 6</h1>
   <h2>Bài 1</h2>
    <Bai1Lab6/>
    <h2>Bài 2</h2>
    <Bai2Lab6/>
    <h2>Bài 3</h2>
    <Bai3Lab6/>
    <h2>Bài 4</h2>
    <Bai4Lab6/>
    <hr>
    <h1 style="color: blue; font-weight: bold;">Lab 7</h1>
    <h2>Bài 1</h2>
    <Bai1Lab7/>
    <h2>Bài 2</h2>
    <Bai2Lab7/>
    <h2>Bài 3</h2>
    <Bai3Lab7/>
    <h2>Bài 4</h2>
    <MainComponent/>
  </main>
</template>

<style scoped>
</style>
