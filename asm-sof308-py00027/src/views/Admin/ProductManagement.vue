<template>
  <div class="product-management">
    <div class="header-section">
      <h2 class="title">Quản lý Sản phẩm</h2>
      <button class="btn btn-primary btn-with-icon" @click="showAddModal">
        <i class="bi bi-plus-circle-fill"></i>
        <span>Thêm sản phẩm mới</span>
      </button>
    </div>

    <div v-if="toastMessage" class="toast-notification success">
      {{ toastMessage }}
    </div>

    <div class="table-container">
      <div class="search-bar">
        <input type="text" v-model="searchQuery" placeholder="Tìm kiếm sản phẩm..." class="search-input">
      </div>
      <div class="card">
        <table class="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Hình ảnh</th>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
              <th>Trạng thái</th>
              <th style="width: 180px;">Hành động</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in filteredProducts" :key="product.id">
              <td>{{ product.id }}</td>
              <td>
                <img :src="product.image" alt="Product Image" class="product-image-thumb">
              </td>
              <td>{{ product.name }}</td>
              <td>{{ formatCurrency(product.price) }}</td>
              <td>
                <span :class="['status-tag', product.status]">{{ product.status }}</span>
              </td>
              <td class="actions">
                <button class="btn btn-warning icon-btn" @click="showEditModal(product)" title="Sửa" aria-label="Sửa">
                  <i class="bi bi-pencil-square"></i>
                </button>
                <button class="btn btn-danger icon-btn" @click="confirmDelete(product.id)" title="Xóa" aria-label="Xóa">
                  <i class="bi bi-trash-fill"></i>
                </button>
              </td>
            </tr>
            <tr v-if="filteredProducts.length === 0">
              <td colspan="6" class="no-data">Không tìm thấy sản phẩm nào.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal" v-if="isModalOpen">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ isEditMode ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới' }}</h3>
          <button class="close-btn" @click="closeModal">&times;</button>
        </div>

        <form @submit.prevent="saveProduct" class="modal-form">
          <div class="form-group">
            <label for="name">Tên sản phẩm</label>
            <input type="text" id="name" v-model="currentProduct.name" required>
          </div>

          <div class="form-group">
            <label for="price">Giá</label>
            <input type="number" id="price" v-model.number="currentProduct.price" min="0" required>
          </div>

          <div class="form-group">
            <label for="image">Chọn hình ảnh</label>
            <input
              id="image"
              type="file"
              accept="image/*"
              class="file-input"
              @change="onSelectImage"
              :required="!isEditMode && !currentProduct.image"
            />
            <small class="hint">Chấp nhận file ảnh (tối đa 2MB).</small>

            <div v-if="currentProduct.image" class="image-preview">
              <img :src="currentProduct.image" alt="Xem trước ảnh" class="preview-img" />
            </div>
          </div>

          <div class="form-group">
            <label for="status">Trạng thái</label>
            <select id="status" v-model="currentProduct.status">
              <option value="Còn hàng">Còn hàng</option>
              <option value="Hết hàng">Hết hàng</option>
            </select>
          </div>

          <div class="form-actions">
            <button type="button" class="btn" @click="closeModal">Hủy</button>
            <button type="submit" class="btn btn-primary">{{ isEditMode ? 'Cập nhật' : 'Thêm' }}</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const products = ref([
  // Có thể giữ mock ảnh link sẵn; item mới sẽ lưu Base64
  { id: 1, name: 'Áo Thun Cao Cấp 2023', price: 250000, status: 'Còn hàng', image: 'https://via.placeholder.com/100' },
  { id: 2, name: 'Tai Nghe Bluetooth Pro', price: 1200000, status: 'Còn hàng', image: 'https://via.placeholder.com/100' },
  { id: 3, name: 'Giày Sneaker Đẹp',      price: 800000, status: 'Hết hàng', image: 'https://via.placeholder.com/100' },
  { id: 4, name: 'Ba Lô Du Lịch',         price: 450000, status: 'Còn hàng', image: 'https://via.placeholder.com/100' },
])

const isModalOpen = ref(false)
const isEditMode = ref(false)
const currentProduct = ref({})
const toastMessage = ref('')
const searchQuery = ref('')

const filteredProducts = computed(() => {
  if (!searchQuery.value) return products.value
  const q = searchQuery.value.toLowerCase()
  return products.value.filter(p => p.name.toLowerCase().includes(q) || p.id.toString().includes(q))
})

const formatCurrency = (amount) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)

const showAddModal = () => {
  isEditMode.value = false
  currentProduct.value = { id: getNextId(), name: '', price: 0, status: 'Còn hàng', image: '' }
  isModalOpen.value = true
}
const showEditModal = (product) => {
  isEditMode.value = true
  // copy để không ảnh hưởng dữ liệu gốc
  currentProduct.value = { ...product }
  isModalOpen.value = true
}
const closeModal = () => {
  isModalOpen.value = false
  currentProduct.value = {}
}

const saveProduct = () => {
  // Bắt buộc có ảnh khi thêm mới
  if (!isEditMode.value && !currentProduct.value.image) {
    alert('Vui lòng chọn hình ảnh cho sản phẩm.')
    return
  }

  if (isEditMode.value) {
    const idx = products.value.findIndex(p => p.id === currentProduct.value.id)
    if (idx !== -1) {
      products.value[idx] = { ...currentProduct.value }
      showToast('Cập nhật sản phẩm thành công!')
    }
  } else {
    products.value.push({ ...currentProduct.value })
    showToast('Thêm sản phẩm mới thành công!')
  }
  closeModal()
}

const confirmDelete = (id) => {
  if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này không?')) {
    products.value = products.value.filter(p => p.id !== id)
    showToast('Xóa sản phẩm thành công!')
  }
}

const showToast = (message) => {
  toastMessage.value = message
  setTimeout(() => (toastMessage.value = ''), 3000)
}
const getNextId = () => (products.value.length ? Math.max(...products.value.map(p => p.id)) + 1 : 1)

// ==== Upload & preview ảnh (Base64) ====
function onSelectImage (e) {
  const file = e.target.files && e.target.files[0]
  if (!file) return

  if (!file.type.startsWith('image/')) {
    alert('File không hợp lệ, vui lòng chọn ảnh.')
    e.target.value = ''
    return
  }
  if (file.size > 2 * 1024 * 1024) {
    alert('Ảnh quá lớn. Vui lòng chọn ảnh dưới 2MB.')
    e.target.value = ''
    return
  }

  readFileAsDataURL(file).then((dataUrl) => {
    currentProduct.value.image = dataUrl // lưu luôn base64 vào sản phẩm
  }).catch(() => {
    alert('Không thể đọc file ảnh, vui lòng thử lại.')
  })
}

function readFileAsDataURL (file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(new Error('read error'))
    reader.readAsDataURL(file)
  })
}
</script>

<style scoped>
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css");

.product-management { padding: 2rem; font-family: 'Arial', sans-serif; }

.header-section { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; }
.title { font-size: 2rem; font-weight: 700; color: #0d1a49; }

/* TOAST */
.toast-notification {
  position: fixed; top: 20px; right: 20px; padding: 12px 24px; border-radius: 8px; color: white; z-index: 1000;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15); animation: slideIn .3s ease, fadeOut 2.7s ease .3s forwards;
}
.toast-notification.success { background-color: #10b981; }
@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
@keyframes fadeOut { to { opacity: 0; transform: translateX(100%); } }

/* TABLE CARD */
.table-container { background: white; border-radius: 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); overflow-x: auto; }
.search-bar { padding: 1rem; border-bottom: 1px solid #f0f0f0; }
.search-input {
  width: 100%; max-width: 300px; padding: .5rem 1rem; border: 1px solid #ced4da; border-radius: 8px; outline: none;
  transition: border-color .2s, box-shadow .2s;
}
.search-input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 4px rgba(14,165,233,.15); }

.card { background: white; border-radius: 10px; overflow: hidden; }
.data-table { width: 100%; border-collapse: collapse; }
.data-table th, .data-table td { padding: 1rem; text-align: left; border-bottom: 1px solid #f0f0f0; vertical-align: middle; }
.data-table th { background-color: #f8f9fa; font-weight: 600; color: #343a40; }

.product-image-thumb { width: 50px; height: 50px; object-fit: cover; border-radius: 5px; }

.status-tag { padding: .3rem .8rem; border-radius: 20px; font-size: .85rem; font-weight: 600; }
.status-tag.Còn.hàng { background-color: #d1fae5; color: #065f46; border: 1px solid #a7f3d0; }
.status-tag.Hết.hàng { background-color: #fee2e2; color: #7f1d1d; border: 1px solid #fecaca; }

.actions { display: flex; gap: .5rem; align-items: center; }
.no-data { text-align: center; color: #6c757d; font-style: italic; padding: 2rem; }

/* MODAL */
.modal { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: grid; place-items: center; z-index: 1000; }
.modal-content { background: white; border-radius: 10px; width: 90%; max-width: 500px; padding: 2rem; box-shadow: 0 5px 15px rgba(0,0,0,0.2); }
.modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid #e9ecef; }
.modal-header h3 { margin: 0; color: #0d1a49; }
.close-btn { background: none; border: none; font-size: 2rem; cursor: pointer; color: #6c757d; }

.modal-form { display: flex; flex-direction: column; gap: 1.2rem; }
.form-group label { display: block; font-weight: 600; margin-bottom: .5rem; }
.form-group input, .form-group select { width: 100%; padding: .75rem; border: 1px solid #ced4da; border-radius: 8px; outline: none; }
.form-group input:focus, .form-group select:focus { border-color: #0ea5e9; box-shadow: 0 0 0 4px rgba(14,165,233,.15); }

/* Upload ảnh */
.file-input { background: #fff; }
.hint { display: block; color: #6b7280; margin-top: .35rem; font-size: .85rem; }
.image-preview { margin-top: .75rem; }
.preview-img { width: 160px; height: 160px; object-fit: cover; border-radius: 10px; box-shadow: 0 4px 12px rgba(0,0,0,.08); border: 1px solid #e5e7eb; }

.form-actions { display: flex; justify-content: flex-end; gap: .5rem; margin-top: .5rem; }

/* BUTTONS */
.btn {
  padding: .6rem .95rem; border-radius: 8px; cursor: pointer; border: none; font-weight: 600;
  background: #e2e8f0; color: #0f172a; transition: transform .05s ease, filter .2s ease;
  display: inline-flex; align-items: center; gap: .5rem;
}
.btn:active { transform: translateY(1px); }
.btn:hover { filter: brightness(0.98); }
.btn-primary { background-color: #0ea5e9; color: white; }
.btn-warning { background-color: #f59e0b; color: white; }
.btn-danger  { background-color: #ef4444; color: white; }
.btn:disabled { opacity: .6; cursor: not-allowed; }
.btn-with-icon i { font-size: 1.1rem; }

/* Icon-only */
.icon-btn { width: 38px; height: 38px; padding: 0; justify-content: center; }
.icon-btn i { font-size: 1.05rem; }
</style>
