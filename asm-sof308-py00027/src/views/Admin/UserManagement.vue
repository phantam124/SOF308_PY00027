<template>
  <div class="management-container">
    <h2>Quản lý Tài khoản người dùng</h2>

    <div class="card">
      <div class="card-header">
        <div class="search-bar">
          <input
            v-model="query"
            type="text"
            placeholder="Tìm kiếm người dùng (tên, email)..."
            class="search-input"
          />
        </div>
      </div>

      <table class="data-table">
        <thead>
          <tr>
            <th>Tên người dùng</th>
            <th>Email</th>
            <th>Vai trò</th>
            <th>Trạng thái</th>
            <th style="width: 180px;">Hành động</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="user in filteredUsers"
            :key="user.id"
            :class="{'is-disabled': user.status === 'DISABLED'}"
          >
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td :class="{'role-admin': user.role === 'admin', 'role-user': user.role === 'user'}">
              {{ user.role }}
            </td>
            <td>
              <span class="status-badge" :class="user.status === 'ACTIVE' ? 'active' : 'disabled'">
                {{ user.status === 'ACTIVE' ? 'Hoạt động' : 'Đã vô hiệu hóa' }}
              </span>
            </td>
            <td class="actions">
              <!-- Toggle trạng thái -->
              <button
                @click="toggleUserStatus(user)"
                class="btn icon-btn"
                :class="user.status === 'ACTIVE' ? 'btn-secondary' : 'btn-success'"
                :title="user.status === 'ACTIVE' ? 'Vô hiệu hóa' : 'Kích hoạt'"
                :aria-label="user.status === 'ACTIVE' ? 'Vô hiệu hóa' : 'Kích hoạt'"
              >
                <i :class="user.status === 'ACTIVE' ? 'bi bi-person-slash' : 'bi bi-person-check'"></i>
              </button>

              <!-- Đặt lại mật khẩu -->
              <button
                class="btn btn-warning icon-btn"
                @click="openResetModal(user)"
                :disabled="user.status === 'DISABLED'"
                :title="user.status === 'DISABLED' ? 'Tài khoản đang bị vô hiệu hóa' : 'Đặt lại mật khẩu'"
                aria-label="Đặt lại mật khẩu"
              >
                <i class="bi bi-key-fill"></i>
              </button>

              <!-- Xóa -->
              <button
                class="btn btn-danger icon-btn"
                @click="deleteUser(user.id)"
                title="Xóa"
                aria-label="Xóa"
              >
                <i class="bi bi-trash-fill"></i>
              </button>
            </td>
          </tr>

          <tr v-if="!loading && filteredUsers.length === 0">
            <td colspan="5" class="empty">Không có người dùng phù hợp.</td>
          </tr>
          <tr v-if="loading">
            <td colspan="5" class="empty">Đang tải dữ liệu...</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal: Đặt lại mật khẩu -->
    <div v-if="resetModal.open" class="modal-overlay" @click.self="closeResetModal">
      <div class="modal" role="dialog" aria-modal="true">
        <h3>Đặt lại mật khẩu</h3>
        <p class="muted">
          Người dùng:
          <strong>{{ resetModal.user?.name }}</strong>
          ({{ resetModal.user?.email }})
        </p>

        <div class="form-field">
          <label>Mật khẩu mới</label>
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model.trim="resetModal.newPass"
            placeholder="Nhập mật khẩu mới"
            autocomplete="new-password"
            @keyup.enter="submitReset"
          />
        </div>
        <div class="form-field">
          <label>Nhập lại mật khẩu</label>
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model.trim="resetModal.confirmPass"
            placeholder="Nhập lại mật khẩu mới"
            autocomplete="new-password"
            @keyup.enter="submitReset"
          />
        </div>

        <div class="checkbox">
          <input id="showPass" type="checkbox" v-model="showPassword" />
          <label for="showPass">Hiện mật khẩu</label>
        </div>

        <div class="modal-actions">
          <button class="btn" @click="closeResetModal" :disabled="resetModal.loading">Hủy</button>
          <button class="btn btn-primary" @click="submitReset" :disabled="resetModal.loading">
            {{ resetModal.loading ? 'Đang cập nhật...' : 'Cập nhật' }}
          </button>
        </div>

        <p v-if="resetModal.error" class="error-text">{{ resetModal.error }}</p>
        <p v-if="resetModal.success" class="success-text">{{ resetModal.success }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'

const loading = ref(false)
const query = ref('')

// ===== DỮ LIỆU MẪU =====
const users = ref([
  // { id: 'US00000001', name: 'Alice',   email: 'alice@example.com',   role: 'admin', status: 'ACTIVE' },
  { id: 'US00000002', name: 'Bob',     email: 'bob@example.com',     role: 'user',  status: 'ACTIVE' },
  { id: 'US00000003', name: 'Charlie', email: 'charlie@example.com', role: 'user',  status: 'ACTIVE' },
  { id: 'US00000004', name: 'Diana',   email: 'diana@example.com',   role: 'user',  status: 'ACTIVE' },
  { id: 'US00000005', name: 'Evan',    email: 'evan@example.com',    role: 'user',  status: 'ACTIVE' },
  { id: 'US00000006', name: 'Fiona',   email: 'fiona@example.com',   role: 'user',  status: 'ACTIVE' },
  { id: 'US00000007', name: 'Grace',   email: 'grace@example.com',   role: 'user',  status: 'ACTIVE' },
  { id: 'US00000008', name: 'Henry',   email: 'henry@example.com',   role: 'user',  status: 'ACTIVE' }
])

// ===== Lọc theo ô tìm kiếm =====
const filteredUsers = computed(() => {
  const q = query.value.toLowerCase().trim()
  if (!q) return users.value
  return users.value.filter(u =>
    (u.name?.toLowerCase().includes(q)) ||
    (u.email?.toLowerCase().includes(q))
  )
})

// ===== Modal đặt lại mật khẩu (mock) =====
const resetModal = reactive({
  open: false,
  user: null,
  newPass: '',
  confirmPass: '',
  loading: false,
  error: '',
  success: ''
})
const showPassword = ref(false)

function openResetModal (user) {
  resetModal.open = true
  resetModal.user = user
  resetModal.newPass = ''
  resetModal.confirmPass = ''
  resetModal.error = ''
  resetModal.success = ''
  showPassword.value = false
}

function closeResetModal () {
  if (resetModal.loading) return
  resetModal.open = false
}

function submitReset () {
  resetModal.error = ''
  resetModal.success = ''

  if (!resetModal.newPass || resetModal.newPass.length < 6) {
    resetModal.error = 'Mật khẩu phải có ít nhất 6 ký tự.'
    return
  }
  if (resetModal.newPass !== resetModal.confirmPass) {
    resetModal.error = 'Mật khẩu nhập lại không khớp.'
    return
  }

  resetModal.loading = true
  setTimeout(() => {
    resetModal.loading = false
    resetModal.success = 'Đặt lại mật khẩu thành công (mô phỏng).'
    setTimeout(() => closeResetModal(), 900)
  }, 600)
}

// ===== Vô hiệu hóa / Kích hoạt (mock) =====
function toggleUserStatus (user) {
  const next = user.status === 'ACTIVE' ? 'DISABLED' : 'ACTIVE'
  const ok = confirm(`${user.status === 'ACTIVE' ? 'Vô hiệu hóa' : 'Kích hoạt'} tài khoản của "${user.name}"?`)
  if (!ok) return
  user.status = next
}

// ===== Xóa user (mock) =====
function deleteUser (userId) {
  const ok = confirm('Bạn có chắc chắn muốn xóa người dùng này? Hành động không thể hoàn tác.')
  if (!ok) return
  users.value = users.value.filter(u => u.id !== userId)
}
</script>

<style scoped>
/* Bootstrap Icons (nếu đã import global có thể bỏ) */
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css");

.management-container { padding: 2rem; }
.card {
  background: white; border-radius: 12px; box-shadow: 0 6px 18px rgba(0,0,0,.06); overflow: hidden;
}
.card-header {
  padding: 1rem 1.25rem; display: flex; justify-content: flex-end; border-bottom: 1px solid #eef2f7;
}
.search-input {
  padding: .6rem 1rem; border: 1px solid #d8e2ee; border-radius: 8px; outline: none; transition: box-shadow .2s, border-color .2s; width: 320px;
}
.search-input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 4px rgba(14,165,233,.15); }

.data-table { width: 100%; border-collapse: collapse; }
.data-table th, .data-table td {
  text-align: left; padding: 1rem 1.25rem; border-bottom: 1px solid #f1f5f9; vertical-align: middle;
}
.data-table th { background-color: #f8fafc; font-weight: 600; color: #334155; }
.empty { text-align: center; color: #64748b; }

.role-admin { color: #d9534f; font-weight: 600; }
.role-user  { color: #0275d8; }

.status-badge {
  display: inline-block; font-size: 12px; padding: 4px 10px; border-radius: 999px; font-weight: 600;
}
.status-badge.active   { color: #065f46; background: #d1fae5; border: 1px solid #a7f3d0; }
.status-badge.disabled { color: #7c2d12; background: #ffedd5; border: 1px solid #fed7aa; }

.is-disabled td { color: #6b7280; }
.is-disabled .btn-warning { opacity: .6; cursor: not-allowed; }

/* Buttons */
.btn {
  padding: .5rem .85rem; border-radius: 8px; cursor: pointer; border: none; font-weight: 600;
  margin-right: .5rem; background: #e2e8f0; color: #0f172a; transition: transform .05s ease, filter .2s ease;
  display: inline-flex; align-items: center; gap: .5rem;
}
.btn:active { transform: translateY(1px); }
.btn:hover { filter: brightness(0.98); }
.btn-primary  { background-color: #0ea5e9; color: white; }
.btn-secondary{ background-color: #94a3b8; color: white; }
.btn-success  { background-color: #10b981; color: white; }
.btn-warning  { background-color: #f59e0b; color: white; }
.btn-danger   { background-color: #ef4444; color: white; }

/* Hành động icon */
.actions { display: flex; gap: .5rem; align-items: center; }
.icon-btn { width: 38px; height: 38px; padding: 0; justify-content: center; }
.icon-btn i { font-size: 1.05rem; }

/* Modal */
.modal-overlay {
  position: fixed; inset: 0; background: rgba(15, 23, 42, 0.45); display: grid; place-items: center; z-index: 50;
}
.modal {
  width: 100%; max-width: 480px; background: white; border-radius: 14px; padding: 1.25rem 1.25rem 1rem; box-shadow: 0 24px 60px rgba(2,8,23,.25);
}
.modal h3 { margin: 0 0 .5rem 0; }
.muted { color: #64748b; margin: 0 0 1rem 0; }
.form-field { margin-bottom: .85rem; }
.form-field label { display: block; margin-bottom: .35rem; font-size: .9rem; color: #334155; }
.form-field input {
  width: 100%; padding: .6rem .75rem; border: 1px solid #d8e2ee; border-radius: 10px; outline: none;
}
.form-field input:focus { border-color: #0ea5e9; box-shadow: 0 0 0 4px rgba(14,165,233,.15); }
.checkbox { display: flex; align-items: center; gap: .5rem; margin: .25rem 0 1rem 0; }
.modal-actions { display: flex; justify-content: flex-end; gap: .5rem; }
.error-text { color: #dc2626; margin-top: .75rem; }
.success-text { color: #059669; margin-top: .75rem; }
</style>
