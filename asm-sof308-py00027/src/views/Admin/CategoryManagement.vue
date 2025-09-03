<template>
  <div class="management-container">
    <h2>Quản lý Danh mục</h2>

    <div class="card">
      <div class="card-header add-action">
        <button @click="addCategory" class="btn btn-success btn-with-icon">
          <i class="bi bi-plus-circle-fill"></i>
          <span>Thêm danh mục mới</span>
        </button>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên danh mục</th>
            <th style="width:140px">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(category, index) in categories" :key="category.id">
            <td>{{ index + 1 }}</td>
            <td>{{ category.name }}</td>
            <td class="actions">
              <!-- Edit -->
              <button
                class="btn btn-primary icon-btn"
                @click="editCategory(category)"
                title="Sửa danh mục"
                aria-label="Sửa danh mục"
              >
                <i class="bi bi-pencil-square"></i>
              </button>

              <!-- Delete -->
              <button
                class="btn btn-danger icon-btn"
                @click="deleteCategory(category.id)"
                title="Xóa danh mục"
                aria-label="Xóa danh mục"
              >
                <i class="bi bi-trash-fill"></i>
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const categories = ref([
  { id: 1, name: 'Điện tử' },
  { id: 2, name: 'Thời trang nam' },
  { id: 3, name: 'Sách' },
  { id: 4, name: 'Đồ gia dụng' },
])

const addCategory = () => {
  const newCategoryName = prompt('Nhập tên danh mục mới:')
  if (newCategoryName) {
    const newId = categories.value.length
      ? Math.max(...categories.value.map(c => c.id)) + 1
      : 1
    categories.value.push({ id: newId, name: newCategoryName })
  }
}

const editCategory = (category) => {
  const newName = prompt('Sửa tên danh mục:', category.name)
  if (newName) category.name = newName
}

const deleteCategory = (categoryId) => {
  if (confirm('Bạn có chắc chắn muốn xóa danh mục này không?')) {
    categories.value = categories.value.filter(cat => cat.id !== categoryId)
  }
}
</script>

<style scoped>
/* Bootstrap Icons (nếu bạn đã import global rồi có thể bỏ dòng này) */
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css");

.management-container { padding: 2rem; }

.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}
.card-header { padding: 1.5rem; border-bottom: 1px solid #f0f0f0; }
.add-action { text-align: right; }

.data-table { width: 100%; border-collapse: collapse; }
.data-table th, .data-table td {
  text-align: left;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #f0f0f0;
  vertical-align: middle;
}
.data-table th { background-color: #f8f9fa; font-weight: 600; color: #343a40; }

/* Hàng nút icon */
.actions { display: flex; gap: .5rem; align-items: center; }

/* Buttons (giữ style giống trang tài khoản) */
.btn {
  padding: .5rem 1rem;
  border-radius: 8px;
  cursor: pointer;
  border: none;
  font-weight: 600;
  background: #e2e8f0;
  color: #0f172a;
  transition: transform .05s ease, filter .2s ease;
  display: inline-flex;
  align-items: center;
  gap: .5rem;
}
.btn:active { transform: translateY(1px); }
.btn:hover { filter: brightness(0.98); }

.btn-success { background-color: #10b981; color: white; }
.btn-primary { background-color: #f59e0b; color: white; }
.btn-danger  { background-color: #ef4444; color: white; }

/* Chỉ icon: hình vuông, canh giữa */
.icon-btn {
  width: 38px;
  height: 38px;
  padding: 0;             /* dùng kích thước cố định */
  justify-content: center;
}
.icon-btn i { font-size: 1.05rem; }

/* Nút thêm có icon + text */
.btn-with-icon i { font-size: 1.1rem; }
</style>
