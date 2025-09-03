<template>
  <div class="auth-container">
    <!-- Toast Notification -->
    <div v-if="successMessage" class="toast-notification">
      {{ successMessage }}
    </div>

    <div class="glass-card">
      <div class="tabs">
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'login' }"
          @click="switchTab('login')"
        >
          Đăng nhập
        </button>
        <button
          class="tab-btn"
          :class="{ active: activeTab === 'register' }"
          @click="switchTab('register')"
        >
          Đăng ký
        </button>
        <div class="tab-indicator" :style="indicatorStyle"></div>
      </div>

      <div class="card-content">
        <!-- Form Đăng nhập -->
        <form v-if="activeTab === 'login'" class="form-group" @submit.prevent="handleLogin">
          <div class="input-field">
            <label for="login-email">Email</label>
            <input
              type="email"
              id="login-email"
              placeholder="hello@world.com"
              class="input-control"
              v-model="loginForm.email"
              required
            />
            <span class="focus-border"></span>
            <p v-if="loginError" class="error-text">{{ loginError }}</p>
          </div>

          <div class="input-field">
            <label for="login-password">Mật khẩu</label>
            <input
              type="password"
              id="login-password"
              placeholder="••••••••"
              class="input-control"
              v-model="loginForm.password"
              required
            />
            <span class="focus-border"></span>
          </div>

          <button type="submit" class="btn full">
            <span class="btn-text">Đăng nhập</span>
            <span class="btn-arrow">→</span>
          </button>

          <!-- Divider -->
          <div class="or-divider"><span>hoặc</span></div>

          <!-- Google official button -->
          <div class="g-btn-holder">
            <div ref="googleBtnRef"></div>
          </div>
          <p v-if="googleError" class="error-text" style="text-align:center; margin-top:8px">{{ googleError }}</p>
        </form>

        <!-- Form Đăng ký -->
        <form v-else class="form-group" @submit.prevent="handleRegister">
          <div class="input-field">
            <label for="register-name">Tên đầy đủ</label>
            <input
              type="text"
              id="register-name"
              placeholder="Nguyễn Văn A"
              class="input-control"
              v-model="registerForm.name"
              required
            />
            <span class="focus-border"></span>
          </div>

          <div class="input-field">
            <label for="register-email">Email</label>
            <input
              type="email"
              id="register-email"
              placeholder="example@mail.com"
              class="input-control"
              v-model="registerForm.email"
              required
            />
            <span class="focus-border"></span>
            <p v-if="registerError.email" class="error-text">{{ registerError.email }}</p>
          </div>

          <div class="input-field">
            <label for="register-password">Mật khẩu</label>
            <input
              type="password"
              id="register-password"
              placeholder="••••••••"
              class="input-control"
              v-model="registerForm.password"
              required
            />
            <span class="focus-border"></span>
            <p class="password-hint">Mật khẩu tối thiểu 8 ký tự</p>
            <p v-if="registerError.password" class="error-text">{{ registerError.password }}</p>
          </div>

          <div class="input-field">
            <label for="register-confirm">Xác nhận mật khẩu</label>
            <input
              type="password"
              id="register-confirm"
              placeholder="••••••••"
              class="input-control"
              v-model="registerForm.confirmPassword"
              required
            />
            <span class="focus-border"></span>
            <p v-if="registerError.confirmPassword" class="error-text">{{ registerError.confirmPassword }}</p>
          </div>

          <button type="submit" class="btn full">
            <span class="btn-text">Đăng ký</span>
            <span class="btn-arrow">→</span>
          </button>
        </form>

        <div class="footer">
          <p class="link-text" v-if="activeTab === 'login'">
            Chưa có tài khoản?
            <a class="link" @click="switchTab('register')">Đăng ký ngay</a>
          </p>
          <p class="link-text" v-else>
            Đã có tài khoản?
            <a class="link" @click="switchTab('login')">Đăng nhập ngay</a>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const emit = defineEmits(['login-success'])

/* ===== Regex validate email ===== */
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/* ===== Mock users (giữ nguyên) ===== */
const mockUsers = ref([
  { email: 'user1@example.com', password: '123456', name: 'Nguyễn Văn A', role: 'user' },
  { email: 'user2@example.com', password: '123456', name: 'Trần Thị B', role: 'user' },
  { email: 'test@example.com',  password: '123456', name: 'Lê Văn C',   role: 'admin' }
])

/* ===== State ===== */
const activeTab = ref('login')
const loginForm = ref({ email: '', password: '' })
const loginError = ref('')
const successMessage = ref('')

const registerForm = ref({ name: '', email: '', password: '', confirmPassword: '' })
const registerError = ref({ email: '', password: '', confirmPassword: '' })

/* ===== Tabs indicator ===== */
const indicatorStyle = computed(() => ({
  left: activeTab.value === 'login' ? '0' : '50%',
  width: '50%'
}))
const switchTab = async (tab) => {
  activeTab.value = tab
  if (tab === 'login') {
    await nextTick()
    renderGoogleButton()
  }
}

/* ===== GOOGLE Identity Services ===== */
const googleBtnRef = ref(null)
const gsiReady = ref(false)
const googleError = ref('')

// Lấy Client ID từ .env (Vite)
const CLIENT_ID = import.meta.env?.VITE_GOOGLE_CLIENT_ID || ''
if (!CLIENT_ID) {
  googleError.value = 'Thiếu VITE_GOOGLE_CLIENT_ID trong .env (đặt ở project root và restart dev server).'
}

function loadGoogleScript () {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.id) return resolve()
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.defer = true
    s.onload = resolve
    s.onerror = () => reject(new Error('Không thể tải Google Identity Services'))
    document.head.appendChild(s)
  })
}

// Decode JWT base64url-safe
function decodeJwt (token) {
  const base64Url = token.split('.')[1]
  const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
  const jsonPayload = decodeURIComponent(
    atob(padded).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')
  )
  return JSON.parse(jsonPayload)
}

function handleGoogleResponse (response) {
  try {
    const payload = decodeJwt(response.credential)
    const user = {
      email: payload.email,
      name: payload.name || payload.given_name || 'Người dùng',
      picture: payload.picture,
      role: 'user',
      sub: payload.sub,
      provider: 'google'
    }
    localStorage.setItem('user', JSON.stringify(user))
    alert(`Đăng nhập Google thành công! Chào mừng ${user.name}`)
    emit('login-success', user)
    router.push('/')
  } catch (e) {
    console.error(e)
    googleError.value = 'Lỗi xác thực Google. Vui lòng thử lại.'
  }
}

async function initGSI() {
  try {
    if (!CLIENT_ID) {
      googleError.value = 'Thiếu GOOGLE CLIENT ID (.env).'
      return
    }
    await loadGoogleScript()
    window.google.accounts.id.initialize({
      client_id: CLIENT_ID,
      callback: handleGoogleResponse,
      ux_mode: 'popup',
      auto_select: false,
      cancel_on_tap_outside: true
    })
    gsiReady.value = true
  } catch (err) {
    console.error(err)
    googleError.value = 'Không thể khởi tạo Google. Kiểm tra mạng/Client ID.'
  }
}

function renderGoogleButton() {
  if (!gsiReady.value || !googleBtnRef.value) return
  const holder = googleBtnRef.value
  while (holder.firstChild) holder.removeChild(holder.firstChild)
  window.google.accounts.id.renderButton(holder, {
    theme: 'outline',
    size: 'large',
    text: 'continue_with',
    width: 360,
    shape: 'pill',
    logo_alignment: 'left'
  })
}

/* ===== Mounted ===== */
onMounted(async () => {
  await initGSI()
  await nextTick()
  renderGoogleButton()
})

/* ===== Login/Register thường ===== */
const handleLogin = async () => {
  loginError.value = ''
  successMessage.value = ''
  const email = (loginForm.value.email || '').trim()

  // Validate email format
  if (!emailRegex.test(email)) {
    loginError.value = 'Email không hợp lệ.'
    return
  }

  const user = mockUsers.value.find(
    u => u.email === email && u.password === loginForm.value.password
  )

  if (user) {
    localStorage.setItem('user', JSON.stringify(user))
    alert(`Đăng nhập thành công${user.role === 'admin' ? ' (Admin)' : ''}! Chào mừng ${user.name}`)
    router.push(user.role === 'admin' ? '/admin' : '/')
    emit('login-success', user)
    loginForm.value = { email: '', password: '' }
  } else {
    loginError.value = 'Email hoặc mật khẩu không đúng. Vui lòng thử lại.'
  }
}

const handleRegister = () => {
  registerError.value = { email: '', password: '', confirmPassword: '' }

  const email = (registerForm.value.email || '').trim()
  if (!emailRegex.test(email)) {
    registerError.value.email = 'Email không hợp lệ!'
    return
  }
  if (registerForm.value.password !== registerForm.value.confirmPassword) {
    registerError.value.confirmPassword = 'Mật khẩu xác nhận không khớp!'; return
  }
  if (registerForm.value.password.length < 8) {
    registerError.value.password = 'Mật khẩu phải có ít nhất 8 ký tự!'; return
  }
  const existingUser = mockUsers.value.find(u => u.email === email)
  if (existingUser) {
    registerError.value.email = 'Email này đã được đăng ký. Vui lòng dùng email khác.'; return
  }

  mockUsers.value.push({
    email,
    password: registerForm.value.password,
    name: registerForm.value.name,
    role: 'user'
  })

  successMessage.value = `Đăng ký thành công cho ${registerForm.value.name}! Vui lòng đăng nhập.`
  activeTab.value = 'login'
  registerForm.value = { name: '', email: '', password: '', confirmPassword: '' }
  setTimeout(() => (successMessage.value = ''), 2000)
}
</script>

<style scoped>
/* Toast Notification */
.toast-notification {
  position: fixed;
  top: 20px; right: 20px;
  background: linear-gradient(to right, #4361ee, #3a0ca3);
  color: #fff; padding: 12px 24px; border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,.15);
  z-index: 1000; font-size: 14px; font-weight: 500;
  animation: slideIn .3s ease, fadeOut 2s ease 1.7s forwards;
}
@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
@keyframes fadeOut { to { opacity: 0; transform: translateX(100%); } }

.error-text { color: #e53e3e; font-size: 12px; margin-top: 5px; }

.auth-container {
  display:flex; justify-content:center; align-items:center;
  min-height:100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding:20px;
}
.glass-card {
  width:100%; max-width:420px;
  background: rgba(255,255,255,0.9);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  border-radius:16px; box-shadow: 0 8px 32px rgba(31,38,135,0.15);
  padding:0; border:1px solid rgba(255,255,255,0.18);
  overflow:hidden; transition: transform .3s ease, box-shadow .3s ease;
}
.glass-card:hover { transform: translateY(-5px); box-shadow: 0 12px 40px rgba(31,38,135,0.2); }

.tabs { display:flex; position:relative; background: rgba(255,255,255,.7); border-bottom:1px solid rgba(0,0,0,.05); }
.tab-btn {
  flex:1; padding:16px 0; font-size:16px; font-weight:600; color:#4a5568;
  background:transparent; border:none; cursor:pointer; transition:all .3s ease; position:relative; z-index:1;
}
.tab-btn.active { color:#4361ee; }
.tab-indicator {
  position:absolute; bottom:0; height:3px;
  background: linear-gradient(to right, #4361ee, #3a0ca3);
  transition: all .3s cubic-bezier(.68,-.55,.265,1.55);
}

.card-content { padding:30px; }
.form-group { display:flex; flex-direction:column; gap:20px; }

.input-field { position:relative; margin-bottom:5px; }
.input-field label { display:block; margin-bottom:8px; font-size:14px; font-weight:500; color:#4a5568; }
.input-control {
  width:100%; padding:12px 16px; font-size:15px; border:1px solid #e2e8f0; border-radius:8px;
  background-color: rgba(255,255,255,0.7); transition: all .3s ease; box-sizing:border-box;
}
.input-control:focus { outline:none; border-color:#4361ee; background:#fff; box-shadow: 0 0 0 3px rgba(67,97,238,.1); }
.focus-border { position:absolute; bottom:-1px; left:50%; width:0; height:2px; background-color:#4361ee; transition:all .3s ease; transform: translateX(-50%); }
.input-control:focus ~ .focus-border { width:100%; left:0; transform: translateX(0); }

.password-hint { font-size:12px; color:#64748b; margin-top:5px; }

.btn {
  position:relative; display:flex; justify-content:center; align-items:center;
  padding:14px 24px; border-radius:8px; font-size:15px; font-weight:600; cursor:pointer;
  transition: all .3s ease; overflow:hidden; border:none;
}
.btn.full { width:100%; background: linear-gradient(to right, #4361ee, #3a0ca3); color:#fff; }
.btn:hover { transform: translateY(-2px); box-shadow: 0 6px 12px rgba(67,97,238,.2); }
.btn-arrow { margin-left: 8px; transform: translateX(0); transition: transform .3s ease; }
.btn:hover .btn-arrow { transform: translateX(4px); }

.or-divider {
  display:flex; align-items:center; gap:12px; color:#64748b; font-size:13px;
  margin: 4px 0 10px;
}
.or-divider::before, .or-divider::after { content:""; height:1px; flex:1; background:#e5e7eb; }

.g-btn-holder { display:flex; justify-content:center; margin-bottom:10px; }
.g-btn-holder > div { width:100% !important; display:flex; justify-content:center; }

.btn.google {
  margin-top: 6px;
  background: #fff; color:#444; border: 1px solid #ccc;
  display:flex; align-items:center; justify-content:center;
}
.btn.google:disabled { opacity:.6; cursor:not-allowed; }
.btn.google:hover { background:#f7f7f7; }
.google-icon { width:18px; height:18px; margin-right:8px; }

.footer { margin-top:25px; text-align:center; }
.link-text { color:#718096; font-size:14px; }
.link { color:#4361ee; font-weight:600; text-decoration:none; transition: color .2s ease; cursor:pointer; }
.link:hover { color:#3a0ca3; text-decoration: underline; }

@media (max-width: 480px) {
  .card-content { padding: 25px 20px; }
  .tab-btn { font-size: 15px; padding: 14px 0; }
}
</style>
