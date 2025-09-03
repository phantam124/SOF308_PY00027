<template>
  <div class="profile-container">
    <div class="profile-card">
      <div class="avatar">{{ user.avatar }}</div>
      <h2 class="user-name">{{ user.name }}</h2>
      <p class="user-email">{{ user.email }}</p>

      <button class="btn-edit" @click="openModal">
        <i class="bi bi-pencil"></i> Chỉnh sửa hồ sơ
      </button>
    </div>

    <!-- Modal -->
    <transition name="fade">
      <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
        <div class="modal">
          <div class="modal-header">
            <h3>Chỉnh sửa hồ sơ</h3>
            <button class="btn-icon" @click="closeModal" aria-label="Đóng">
              <i class="bi bi-x-lg"></i>
            </button>
          </div>

          <div class="modal-body">
            <!-- Thông tin cơ bản -->
            <div class="form-grid">
              <div class="form-field">
                <label for="name">Họ tên</label>
                <div class="input-wrap">
                  <i class="bi bi-person input-icon"></i>
                  <input
                    id="name"
                    v-model.trim="editForm.name"
                    type="text"
                    placeholder="Nhập họ tên"
                    :class="{ invalid: errors.name }"
                  />
                </div>
                <p v-if="errors.name" class="error">{{ errors.name }}</p>
              </div>

              <div class="form-field">
                <label for="email">Email</label>
                <div class="input-wrap">
                  <i class="bi bi-envelope input-icon"></i>
                  <input
                    id="email"
                    v-model.trim="editForm.email"
                    type="email"
                    placeholder="name@example.com"
                    :class="{ invalid: errors.email }"
                  />
                </div>
                <p v-if="errors.email" class="error">{{ errors.email }}</p>
              </div>
            </div>

            <!-- Đổi mật khẩu (tuỳ chọn) -->
            <div class="divider">
              <span>Đổi mật khẩu (tuỳ chọn)</span>
            </div>

            <div class="form-grid">
              <div class="form-field">
                <label for="oldPass">Mật khẩu cũ</label>
                <div class="input-wrap">
                  <i class="bi bi-lock input-icon"></i>
                  <input
                    id="oldPass"
                    :type="showOld ? 'text' : 'password'"
                    v-model="editForm.oldPassword"
                    placeholder="••••••••"
                    :class="{ invalid: errors.oldPassword }"
                    autocomplete="current-password"
                  />
                  <button class="btn-ghost" type="button" @click="showOld = !showOld" :aria-label="showOld ? 'Ẩn' : 'Hiện'">
                    <i class="bi" :class="showOld ? 'bi-eye-slash' : 'bi-eye'"></i>
                  </button>
                </div>
                <p v-if="errors.oldPassword" class="error">{{ errors.oldPassword }}</p>
              </div>

              <div class="form-field">
                <label for="newPass">Mật khẩu mới</label>
                <div class="input-wrap">
                  <i class="bi bi-shield-lock input-icon"></i>
                  <input
                    id="newPass"
                    :type="showNew ? 'text' : 'password'"
                    v-model="editForm.newPassword"
                    placeholder="Ít nhất 8 ký tự"
                    :class="{ invalid: errors.newPassword }"
                    autocomplete="new-password"
                  />
                  <button class="btn-ghost" type="button" @click="showNew = !showNew" :aria-label="showNew ? 'Ẩn' : 'Hiện'">
                    <i class="bi" :class="showNew ? 'bi-eye-slash' : 'bi-eye'"></i>
                  </button>
                </div>
                <p v-if="errors.newPassword" class="error">{{ errors.newPassword }}</p>
              </div>

              <div class="form-field form-field-full">
                <label for="confirmPass">Xác nhận mật khẩu mới</label>
                <div class="input-wrap">
                  <i class="bi bi-check2-circle input-icon"></i>
                  <input
                    id="confirmPass"
                    :type="showConfirm ? 'text' : 'password'"
                    v-model="editForm.confirmPassword"
                    placeholder="Nhập lại mật khẩu mới"
                    :class="{ invalid: errors.confirmPassword }"
                    autocomplete="new-password"
                  />
                  <button class="btn-ghost" type="button" @click="showConfirm = !showConfirm" :aria-label="showConfirm ? 'Ẩn' : 'Hiện'">
                    <i class="bi" :class="showConfirm ? 'bi-eye-slash' : 'bi-eye'"></i>
                  </button>
                </div>
                <p v-if="errors.confirmPassword" class="error">{{ errors.confirmPassword }}</p>
              </div>
            </div>

            <!-- Hint -->
            <p class="hint">
              <i class="bi bi-info-circle"></i>
              Chỉ cần nhập đủ 3 ô mật khẩu để đổi mật khẩu. Nếu không, hệ thống sẽ giữ nguyên mật khẩu hiện tại.
            </p>
          </div>

          <div class="modal-footer">
            <button class="btn-cancel" @click="closeModal">Hủy</button>
            <button class="btn-save" :disabled="saving" @click="saveProfile">
              <span v-if="!saving"><i class="bi bi-check2-square"></i> Lưu</span>
              <span v-else class="spinner"></span>
            </button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import 'bootstrap-icons/font/bootstrap-icons.css'

/** -----------------------
 *  State
 * ----------------------*/
const user = reactive({
  name: '',
  email: '',
  posts: 0,
  likes: 0,
  avatar: '👤',
  // Demo: chỉ lưu băm để so khớp "mật khẩu cũ"
  passwordHash: '' // SHA-256 hex
})

const showModal = ref(false)
const showOld = ref(false)
const showNew = ref(false)
const showConfirm = ref(false)
const saving = ref(false)

const editForm = reactive({
  name: '',
  email: '',
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const errors = reactive({
  name: '',
  email: '',
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

/** -----------------------
 *  Utils
 * ----------------------*/
async function sha256Hex(text) {
  const enc = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest('SHA-256', enc)
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')
}

function resetErrors() {
  errors.name = ''
  errors.email = ''
  errors.oldPassword = ''
  errors.newPassword = ''
  errors.confirmPassword = ''
}

function hasPasswordIntent() {
  return editForm.oldPassword || editForm.newPassword || editForm.confirmPassword
}

/** -----------------------
 *  Lifecycle
 * ----------------------*/
onMounted(async () => {
  const saved = JSON.parse(localStorage.getItem('user'))
  if (saved) {
    Object.assign(user, saved)
  } else {
    Object.assign(user, {
      name: '=',
      email: '=',
      avatar: '👤'
    })
  }

  // Nếu chưa có passwordHash (demo), đặt mặc định "12345678"
  if (!user.passwordHash) {
    user.passwordHash = await sha256Hex('12345678')
    localStorage.setItem('user', JSON.stringify(user))
  }

  // Bind form
  editForm.name = user.name
  editForm.email = user.email
})

/** -----------------------
 *  Handlers
 * ----------------------*/
function openModal() {
  // reset form errors & copy lại dữ liệu
  resetErrors()
  editForm.name = user.name
  editForm.email = user.email
  editForm.oldPassword = ''
  editForm.newPassword = ''
  editForm.confirmPassword = ''
  showModal.value = true
}

function closeModal() {
  showModal.value = false
}

function validateBasic() {
  let ok = true
  if (!editForm.name) {
    errors.name = 'Vui lòng nhập họ tên.'
    ok = false
  }
  // Email đơn giản
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editForm.email)
  if (!emailOk) {
    errors.email = 'Email không hợp lệ.'
    ok = false
  }
  return ok
}

async function validatePasswords() {
  // Nếu không có ý định đổi mật khẩu -> hợp lệ
  if (!hasPasswordIntent()) return true

  let ok = true

  // Yêu cầu đủ 3 ô
  if (!editForm.oldPassword) {
    errors.oldPassword = 'Vui lòng nhập mật khẩu cũ.'
    ok = false
  }
  if (!editForm.newPassword) {
    errors.newPassword = 'Vui lòng nhập mật khẩu mới.'
    ok = false
  }
  if (!editForm.confirmPassword) {
    errors.confirmPassword = 'Vui lòng xác nhận mật khẩu mới.'
    ok = false
  }

  if (!ok) return false

  // Kiểm tra mật khẩu cũ
  const oldHash = await sha256Hex(editForm.oldPassword)
  if (oldHash !== user.passwordHash) {
    errors.oldPassword = 'Mật khẩu cũ không đúng.'
    ok = false
  }

  // Độ dài tối thiểu + khuyên có chữ & số
  if (editForm.newPassword.length < 8) {
    errors.newPassword = 'Mật khẩu mới phải từ 8 ký tự trở lên.'
    ok = false
  }
  const mix = /[A-Za-z]/.test(editForm.newPassword) && /\d/.test(editForm.newPassword)
  if (!mix) {
    errors.newPassword = errors.newPassword || 'Nên có cả chữ và số để tăng độ mạnh.'
    // vẫn cho phép lưu nếu đủ 8 ký tự; chỉ cảnh báo nhẹ. (giữ ok)
  }

  // Khớp xác nhận
  if (editForm.newPassword !== editForm.confirmPassword) {
    errors.confirmPassword = 'Xác nhận chưa khớp.'
    ok = false
  }

  // Không cho đặt trùng mật khẩu cũ
  if (ok && editForm.oldPassword === editForm.newPassword) {
    errors.newPassword = 'Mật khẩu mới không được trùng mật khẩu cũ.'
    ok = false
  }

  return ok
}

async function saveProfile() {
  saving.value = true
  resetErrors()

  const basicOk = validateBasic()
  const passOk = await validatePasswords()

  if (!basicOk || !passOk) {
    saving.value = false
    return
  }

  // Cập nhật tên & email
  user.name = editForm.name
  user.email = editForm.email

  // Đổi mật khẩu nếu có nhập đủ 3 ô
  if (hasPasswordIntent()) {
    user.passwordHash = await sha256Hex(editForm.newPassword)
  }

  localStorage.setItem('user', JSON.stringify(user))
  saving.value = false
  closeModal()
}
</script>

<style scoped>
/* Layout chung */
.profile-container {
  display: flex;
  justify-content: center;
  padding: 24px;
  background: #f5f8ff;
}

.profile-card {
  text-align: center;
  padding: 24px;
  border-radius: 16px;
  background: #fff;
  width: 360px;
  box-shadow: 0 10px 30px rgba(2, 132, 199, 0.12);
  border: 1px solid rgba(14,165,233,0.15);
}

.avatar {
  font-size: 56px;
  margin-bottom: 10px;
}

.user-name { margin: 8px 0 4px; font-weight: 700; color: #0f172a; }
.user-email { margin: 0 0 10px; color: #475569; font-size: 14px; }

.stats {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin: 10px 0 16px;
}
.stat-chip {
  background: #e0f2fe;
  color: #0369a1;
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.btn-edit {
  background: #0ea5e9;
  border: none;
  padding: 10px 14px;
  color: white;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: transform .05s ease, background .2s ease;
}
.btn-edit:hover { background: #0284c7; }
.btn-edit:active { transform: translateY(1px); }

/* Modal */
.fade-enter-active, .fade-leave-active { transition: opacity .18s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(15,23,42,.45);
  backdrop-filter: blur(2px);
  display: grid;
  place-items: center;
  padding: 16px;
  z-index: 50;
}

.modal {
  width: min(720px, 100%);
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(2,132,199,.25);
  border: 1px solid rgba(14,165,233,.15);
  overflow: hidden;
}

.modal-header, .modal-footer {
  display: flex; align-items: center; justify-content: space-between;
  padding: 14px 18px;
  background: linear-gradient(180deg, #f0f9ff, #ffffff);
}
.modal-header h3 {
  margin: 0; font-size: 18px; font-weight: 700; color: #0f172a;
}
.btn-icon {
  border: none; background: transparent; cursor: pointer; padding: 6px; border-radius: 8px;
}
.btn-icon:hover { background: rgba(14,165,233,.1); }

.modal-body { padding: 18px; }

/* Lưới form: 2 cột trên desktop, 1 cột trên mobile */
.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px 16px;
}
.form-field { display: flex; flex-direction: column; }
.form-field-full { grid-column: 1 / -1; }

label {
  font-size: 13px; color: #0f172a; font-weight: 600; margin-bottom: 6px;
}

/* Ô nhập có icon trái + nút mắt phải */
.input-wrap {
  position: relative;
  display: flex;
  align-items: center;
}
.input-wrap input {
  width: 100%;
  padding: 12px 42px 12px 40px;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #fff;
  font-size: 14px;
  transition: border .15s ease, box-shadow .15s ease;
  outline: none;
}
.input-wrap input:focus {
  border-color: #0ea5e9;
  box-shadow: 0 0 0 4px rgba(14,165,233,0.15);
}
.input-wrap input.invalid {
  border-color: #ef4444 !important;
  box-shadow: 0 0 0 4px rgba(239,68,68,0.15);
}

.input-icon {
  position: absolute; left: 12px; pointer-events: none;
  color: #64748b; font-size: 16px;
}

.btn-ghost {
  position: absolute; right: 6px;
  border: none; background: transparent; cursor: pointer;
  padding: 8px; border-radius: 10px;
}
.btn-ghost:hover { background: rgba(2,132,199,0.08); }

.error {
  color: #dc2626;
  font-size: 12px;
  margin: 6px 2px 0;
}

.divider {
  margin: 18px 0 12px;
  display: flex; align-items: center; gap: 10px; color: #64748b; font-size: 12px;
}
.divider::before, .divider::after {
  content: ""; flex: 1; height: 1px; background: #e2e8f0;
}

.hint {
  display: inline-flex; align-items: center; gap: 6px;
  margin-top: 6px; color: #475569; font-size: 12px;
}

.modal-footer {
  gap: 10px;
}
.btn-cancel, .btn-save {
  border: none; padding: 10px 14px; border-radius: 12px; font-weight: 700; cursor: pointer;
}
.btn-cancel { background: #e2e8f0; color: #0f172a; }
.btn-cancel:hover { background: #cbd5e1; }

.btn-save { background: #10b981; color: white; min-width: 120px; display: inline-flex; justify-content: center; align-items: center; gap: 8px; }
.btn-save:disabled { opacity: .7; cursor: not-allowed; }
.btn-save:hover:enabled { background: #0ea371; }

/* Spinner mini */
.spinner {
  width: 18px; height: 18px;
  border-radius: 50%;
  border: 2px solid #fff; border-top-color: transparent;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Responsive */
@media (max-width: 640px) {
  .form-grid { grid-template-columns: 1fr; }
}
</style>
