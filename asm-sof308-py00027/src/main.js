import { createApp, ref } from 'vue'
import { createPinia } from 'pinia' // Import Pinia
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Provide cartItems cho toàn bộ ứng dụng
app.provide('cartItems', ref([]))
app.provide('isLoggedIn', ref(false))
app.provide('currentUser', ref(null))

app.use(createPinia()) // Thêm Pinia vào ứng dụng
app.use(router) // Sử dụng Vue Router
app.mount('#app')