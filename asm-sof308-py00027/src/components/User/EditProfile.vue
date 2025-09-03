<template>
  <div class="edit-profile-card">
    <div class="card-header">
      <h2><i class="bi bi-person-gear"></i> Chỉnh sửa hồ sơ</h2>
    </div>
    <div class="card-body">
      <div class="form-group">
        <label for="displayName">
          <i class="bi bi-person-badge"></i> Tên hiển thị
        </label>
        <input 
          type="text" 
          id="displayName" 
          class="form-input"
          value="Nguyễn Văn A"
        >
      </div>

      <div class="form-group">
        <label for="email">
          <i class="bi bi-envelope"></i> Email
        </label>
        <input 
          type="email" 
          id="email" 
          class="form-input"
          value="a@example.com"
        >
      </div>

      <div class="form-group">
        <label for="newPassword">
          <i class="bi bi-lock"></i> Mật khẩu mới
        </label>
        <div class="password-input">
          <input 
            type="password" 
            id="newPassword" 
            class="form-input"
            placeholder="Bỏ trống nếu không đổi"
          >
          <button class="toggle-password" type="button">
            <i class="bi bi-eye"></i>
          </button>
        </div>
        <p class="hint-text">Ít nhất 8 ký tự, bao gồm chữ số và ký tự đặc biệt</p>
      </div>

      <div class="form-actions">
        <button class="cancel-btn" type="button">
          <i class="bi bi-x-circle"></i> Hủy bỏ
        </button>
        <button class="save-btn" type="submit">
          <i class="bi bi-check-circle"></i> Lưu thay đổi
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
// Import Bootstrap Icons
import 'bootstrap-icons/font/bootstrap-icons.css'
</script>

<style scoped>
.edit-profile-card {
  max-width: 500px;
  margin: 2rem auto;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(108, 92, 231, 0.15);
  overflow: hidden;
}

.card-header {
  padding: 1.5rem;
  background: linear-gradient(135deg, #6c5ce7 0%, #a29bfe 100%);
  color: white;
}

.card-header h2 {
  margin: 0;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.card-body {
  padding: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  color: #2d3436;
  font-weight: 500;
  font-size: 0.95rem;
}

.form-input {
  width: 100%;
  padding: 0.8rem 1rem;
  border: 1px solid rgba(108, 92, 231, 0.2);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.6);
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: #6c5ce7;
  box-shadow: 0 0 0 3px rgba(108, 92, 231, 0.1);
}

.password-input {
  position: relative;
}

.toggle-password {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: #636e72;
  cursor: pointer;
  padding: 0.5rem;
}

.hint-text {
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #636e72;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.cancel-btn, .save-btn {
  flex: 1;
  padding: 0.8rem;
  border-radius: 8px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-btn {
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(108, 92, 231, 0.2);
  color: #636e72;
}

.cancel-btn:hover {
  background: rgba(255, 255, 255, 0.8);
  border-color: rgba(108, 92, 231, 0.3);
}

.save-btn {
  background: #6c5ce7;
  border: 1px solid #6c5ce7;
  color: white;
}

.save-btn:hover {
  background: #5649c0;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(108, 92, 231, 0.3);
}

@media (max-width: 576px) {
  .edit-profile-card {
    margin: 1rem;
  }
  
  .card-header, .card-body {
    padding: 1.2rem;
  }
  
  .form-actions {
    flex-direction: column;
    gap: 0.8rem;
  }
}
</style>