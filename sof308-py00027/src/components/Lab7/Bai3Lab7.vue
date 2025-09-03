<template>
  <div class="container">
    <!-- FORM -->
    <div class="form-box">
      <h2>Form Đăng Ký</h2>
      <div class="form-group">
        <label>Họ tên:</label>
        <input type="text" v-model="form.fullName" placeholder="Nhập họ tên" />
      </div>

      <div class="form-group">
        <label>Email:</label>
        <input type="email" v-model="form.email" placeholder="example@gmail.com" />
      </div>

      <div class="form-group">
        <label>Mật khẩu:</label>
        <input type="password" v-model="form.password" placeholder="******" />
      </div>

      <div class="form-group">
        <label>Ngày sinh:</label>
        <input type="date" v-model="form.birthDate" />
      </div>

      <div class="form-group">
        <label>Giới tính:</label>
        <div class="radio-group">
          <label><input type="radio" value="Nam" v-model="form.gender" /> Nam</label>
          <label><input type="radio" value="Nữ" v-model="form.gender" /> Nữ</label>
          <label><input type="radio" value="Khác" v-model="form.gender" /> Khác</label>
        </div>
      </div>

      <div class="form-group">
        <label>Ngôn ngữ:</label>
        <div class="checkbox-group">
          <label><input type="checkbox" value="Tiếng Việt" v-model="form.languages" /> Tiếng Việt</label>
          <label><input type="checkbox" value="Tiếng Anh" v-model="form.languages" /> Tiếng Anh</label>
          <label><input type="checkbox" value="Tiếng Nhật" v-model="form.languages" /> Tiếng Nhật</label>
        </div>
      </div>

      <button class="submit-btn" @click="register">Đăng ký</button>
    </div>

    <!-- THÔNG TIN -->
    <div class="info-box" v-if="submitted">
      <h2>Thông tin đã đăng ký</h2>
      <p><strong>Họ tên:</strong> {{ form.fullName }}</p>
      <p><strong>Email:</strong> {{ form.email }}</p>
      <p><strong>Ngày sinh:</strong> {{ form.birthDate }}</p>
      <p><strong>Giới tính:</strong> {{ form.gender }}</p>
      <p><strong>Ngôn ngữ:</strong> {{ form.languages.join(', ') }}</p>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'

const form = reactive({
  fullName: '',
  email: '',
  password: '',
  birthDate: '',
  gender: '',
  languages: []
})

const submitted = ref(false)

function register() {
  submitted.value = true
}
</script>

<style scoped>
.container {
  display: flex;
  gap: 40px;
  padding: 40px;
  font-family: 'Segoe UI', sans-serif;

}

.form-box, .info-box {
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 360px;
}

h2 {
  margin-bottom: 20px;
  color: #1e90ff;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
}

input[type="text"],
input[type="email"],
input[type="password"],
input[type="date"] {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  outline: none;
  transition: border-color 0.2s;
}

input:focus {
  border-color: #1e90ff;
}

.radio-group, .checkbox-group {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.radio-group label,
.checkbox-group label {
  font-weight: 400;
}

.submit-btn {
  background-color: #1e90ff;
  color: #fff;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover {
  background-color: #0d6efd;
}
</style>
