<template>
  <div class="col-sm-4 m-5">
    <h2>Bình luận bài viết</h2>

    <div class="card">
      <img src="../../assets/images/rau.jpg" alt="Hình ảnh" class="card-img-top" />

      <div class="card-body">
        <h5 class="card-title">3 loại rau củ giàu canxi</h5>
        <p class="card-text">
          Canxi là khoáng chất cần thiết đối với cơ thể người. Có nhiều cách để bổ sung canxi, trong đó bổ sung qua đường ăn uống là cách tốt nhất. Có 3 loại rau củ giàu canxi...
        </p>
      </div>
    </div>

    <!-- FORM BÌNH LUẬN -->
    <form @submit.prevent="submitComment">
      <div class="mt-3">
        <textarea
          id="commentText"
          cols="60"
          v-model="commentText"
          placeholder="Nhập bình luận của bạn"
          class="form-control"
        ></textarea>
      </div>
      <button type="submit" class="btn btn-success mt-2">Gửi bình luận</button>
    </form>

    <!-- DANH SÁCH BÌNH LUẬN -->
    <div v-if="comments.length" class="mt-3">
      <h5>Danh sách các bình luận:</h5>
      <ul style="list-style-type: circle;">
        <li v-for="(comment, index) in comments" :key="index">
          <p><strong>{{ comment.name }}:</strong> {{ comment.text }}</p>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// Nhận tên người dùng từ component cha
const props = defineProps(['username'])

// Dữ liệu form
const commentText = ref('')

// Danh sách bình luận
const comments = ref([])

// Xử lý gửi bình luận
function submitComment() {
  if (commentText.value) {
    comments.value.push({
      name: props.username,      // tên từ props
      text: commentText.value    // nội dung bình luận
    })
    commentText.value = '' // reset ô nhập
  }
}
</script>
