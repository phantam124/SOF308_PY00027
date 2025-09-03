<template>
  <section class="shop-hero purple" role="banner" aria-label="Ưu đãi mua sắm nổi bật">
    <!-- Decorative shapes -->
    <div class="hero-bg"></div>
    <div class="bubble b1"></div>
    <div class="bubble b2"></div>
    <div class="bubble b3"></div>

    <div class="hero-inner">
      <!-- Left content -->
      <div class="hero-content">
        <div class="promo-pill">
          <i class="bi bi-lightning-charge-fill"></i>
          Giảm 30% cho đơn đầu tiên · Mã: <strong>HELLO30</strong>
        </div>

        <h1 class="hero-title">
          Nâng Cấp <span>Phong Cách</span> Của Bạn
        </h1>
        <p class="hero-subtitle">
          Hàng nghìn sản phẩm mới mỗi tuần – giá tốt, giao nhanh, đổi trả dễ dàng.
        </p>

        <!-- Category chips -->
        <ul class="category-chips" aria-label="Danh mục nổi bật">
          <li><button class="chip" @click="$emit('quan-ao','Thời trang')">Thời trang</button></li>
          <li><button class="chip" @click="$emit('pick-category','Điện tử')">Điện tử</button></li>
          <li><button class="chip" @click="$emit('pick-category','Làm đẹp')">Làm đẹp</button></li>
          <li><button class="chip" @click="$emit('pick-category','Thể thao')">Thể thao</button></li>
        </ul>

        <!-- Trust badges -->
        <div class="trust-row" role="list">
          <div class="trust-item" role="listitem">
            <i class="bi bi-truck"></i> Miễn phí vận chuyển
          </div>
          <div class="trust-item" role="listitem">
            <i class="bi bi-arrow-repeat"></i> Đổi trả 7 ngày
          </div>
          <div class="trust-item" role="listitem">
            <i class="bi bi-shield-check"></i> Thanh toán an toàn
          </div>
          <div class="trust-item" role="listitem">
            <i class="bi bi-headset"></i> Hỗ trợ 24/7
          </div>
        </div>
      </div>

      <!-- Right visual (product collage) -->
      <div class="hero-visual" aria-hidden="true">
        <div class="card c1">
          <img :src="images.discount" @error="onImgErr" loading="lazy" alt="Sản phẩm đang giảm giá" />
          <div class="tag">-25%</div>
        </div>

        <div class="card c2">
          <img :src="images.rating" @error="onImgErr" loading="lazy" alt="Sản phẩm được đánh giá cao" />
          <div class="stars">
            <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
            <i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>
            <i class="bi bi-star-half"></i>
          </div>
        </div>

        <div class="card c3">
          <img :src="images.bestseller" @error="onImgErr" loading="lazy" alt="Sản phẩm bán chạy" />
          <div class="mini-pill"><i class="bi bi-check2-circle"></i> Best seller</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, defineEmits, defineProps } from 'vue'

const emits = defineEmits(['search', 'primary-click', 'secondary-click', 'pick-category'])
const q = ref('')
const emitSearch = () => emits('search', q.value.trim())

// Ảnh có thể truyền từ cha; nếu thiếu sẽ dùng mặc định
const props = defineProps({
  images: {
    type: Object,
    default: () => ({
      discount:  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop',
      rating:    'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=1200&auto=format&fit=crop',
      bestseller:'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?q=80&w=1200&auto=format&fit=crop'
    })
  }
})

// Fallback SVG khi ảnh lỗi
const fallbackImg = `data:image/svg+xml;utf8,` +
  encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='320'>
  <defs>
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='#6c5ce7'/><stop offset='100%' stop-color='#a29bfe'/>
    </linearGradient>
  </defs>
  <rect width='100%' height='100%' fill='url(%23g)'/>
  <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
        font-family='sans-serif' font-size='22' fill='white' opacity='0.9'>
    Best seller
  </text>
</svg>`)

const onImgErr = (e) => {
  if (e?.target?.src !== fallbackImg) {
    e.target.src = fallbackImg
    e.target.classList.add('is-fallback')
  }
}
</script>

<style scoped>
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css");

/* ====== Wrapper: Purple tone ====== */
.shop-hero.purple{
  position: relative;
  overflow: hidden;
  border-radius: 24px;
  padding: clamp(28px, 5vw, 56px);
  margin: 24px auto;
  max-width: 1200px;
  background: linear-gradient(135deg, #1a0933 0%, #2d1b4e 100%);
  box-shadow: 0 20px 50px rgba(108, 92, 231, .25);
  border: 1px solid rgba(162, 155, 254, .25);
  color: #fff;
}

/* Decorative gradient mesh */
.hero-bg{
  position:absolute; inset:0;
  background:
    radial-gradient(800px 400px at 80% 20%, rgba(162,155,254,.22), transparent 60%),
    radial-gradient(600px 300px at 10% 90%, rgba(253,121,168,.18), transparent 55%),
    linear-gradient(135deg, rgba(255,255,255,.06), rgba(255,255,255,0));
  pointer-events:none;
  mask-image: radial-gradient(1200px 600px at 50% 40%, #000 60%, transparent 100%);
}

/* Bubbles with old palette */
.bubble{ position:absolute; border-radius:50%; filter: blur(28px); opacity:.55; animation: float 10s ease-in-out infinite; }
.b1{ width:240px; height:240px; right:-60px; top:-60px; background:#6c5ce7; }
.b2{ width:180px; height:180px; right:120px; bottom:-50px; background:#fd79a8; animation-delay:.6s; }
.b3{ width:140px; height:140px; left:-50px; top:30%; background:#00cec9; animation-delay:.3s; }
@keyframes float{ 0%,100%{ transform:translateY(0)} 50%{ transform:translateY(-14px)} }

/* ====== Layout ====== */
.hero-inner{
  position: relative; z-index:1;
  display:grid; grid-template-columns: 1.1fr .9fr;
  align-items:center; gap: clamp(20px, 3vw, 40px);
}
.hero-content{ min-width: 0; }

/* ====== Text ====== */
.promo-pill{
  display:inline-flex; align-items:center; gap:8px;
  padding:6px 12px; border-radius:999px;
  background: rgba(108,92,231,.2);
  border: 1px solid rgba(162,155,254,.35);
  font-weight:600; letter-spacing:.2px;
  backdrop-filter: blur(6px);
  margin-bottom: 14px;
  color:#eae7ff;
}
.promo-pill i{ font-size:16px }

.hero-title{
  font-size: clamp(28px, 4.4vw, 48px);
  font-weight: 800; line-height: 1.1;
  margin: 6px 0 12px;
  text-shadow: 0 8px 26px rgba(108,92,231,.35);
}
.hero-title span{
  position:relative; white-space:nowrap;
  background: linear-gradient(90deg, #ffffff 0%, #a29bfe 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.hero-title span::after{
  content:""; position:absolute; left:0; right:0; bottom:-6px; height:10px;
  background: rgba(108,92,231,.35); border-radius:8px; filter: blur(1px);
}
.hero-subtitle{
  color: rgba(255,255,255,.88);
  font-size: clamp(14px, 1.7vw, 18px);
  line-height: 1.7; max-width: 56ch; margin-bottom: 18px;
}

/* ====== Search ====== */
.hero-search{
  position: relative; display:flex; align-items:center; gap:10px;
  background: rgba(255,255,255,.10);
  border: 1px solid rgba(162,155,254,.35);
  padding: 10px 10px 10px 42px;
  border-radius: 14px;
  backdrop-filter: blur(8px);
}
.hero-search i{ position:absolute; left:12px; font-size:18px; opacity:.9 }
.search-input{
  flex:1; min-width: 0; background: transparent; border: none; outline: none;
  color:#fff; font-size:15px;
}
.search-input::placeholder{ color: rgba(255,255,255,.85) }

/* Buttons in purple tone */
.btn{ 
  border: none; cursor:pointer; font-weight:700; border-radius:12px;
  padding: 10px 16px; transition: transform .2s ease, box-shadow .2s ease, background .2s ease;
  display:inline-flex; align-items:center; gap:8px;
}
.btn-primary{
  background: #6c5ce7; color:#fff; box-shadow: 0 10px 24px rgba(108,92,231,.35);
}
.btn-primary:hover{ transform: translateY(-2px); box-shadow: 0 14px 30px rgba(108,92,231,.5); background:#5649c0 }
.btn-ghost{
  background: transparent; color:#a29bfe; border:2px solid #6c5ce7;
}
.btn-ghost:hover{ transform: translateY(-2px); background: rgba(108,92,231,.1); color:#fff }
.btn.lg{ padding: 12px 18px; border-radius: 14px; }

/* ====== Actions ====== */
.hero-actions{ display:flex; gap:12px; flex-wrap:wrap; margin-top: 14px; margin-bottom: 12px; }

/* ====== Chips ====== */
.category-chips{
  display:flex; gap:10px; padding:0; margin: 6px 0 14px; list-style:none;
  overflow:auto; scrollbar-width: none;
}
.category-chips::-webkit-scrollbar{ display:none }
.chip{
  padding:8px 12px; border-radius:999px;
  border:1px solid rgba(162,155,254,.35);
  background: rgba(108,92,231,.18); color:#fff; font-weight:600;
  white-space:nowrap; transition: background .2s ease, transform .2s ease;
}
.chip:hover{ background: rgba(108,92,231,.28); transform: translateY(-1px) }

/* ====== Trust badges ====== */
.trust-row{ display:grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap:10px; margin-top: 8px; }
.trust-item{
  display:flex; align-items:center; gap:8px;
  background: rgba(162,155,254,.16);
  border: 1px solid rgba(162,155,254,.28);
  padding:10px 12px; border-radius:12px; font-weight:600; color:#eae7ff;
}
.trust-item i{ font-size:18px }

/* ====== Visual side ====== */
.hero-visual{ position: relative; min-height: 360px; }
.card{
  position:absolute; overflow:hidden; border-radius:16px; background:#fff; color:#0f172a;
  box-shadow: 0 14px 38px rgba(26,9,51,.35); border:1px solid rgba(108,92,231,.18);
}
.card img{ width:100%; height:100%; object-fit:cover; display:block }
.card img.is-fallback{
  object-fit: contain;
  background: radial-gradient(400px 200px at 70% 30%, rgba(162,155,254,.15), transparent 60%);
}
.c1{ width: 240px; height: 280px; right: 10px; top: 0; transform: rotate(-4deg) }
.c2{ width: 200px; height: 230px; right: 200px; top: 60px; transform: rotate(6deg) }
.c3{ width: 180px; height: 200px; right: 120px; bottom: 0; transform: rotate(-8deg) }

.tag{
  position:absolute; top:10px; left:10px;
  background:#e84393; color:#fff; font-weight:800;
  padding:6px 10px; border-radius:10px;
  box-shadow: 0 8px 18px rgba(232,67,147,.35);
}
.stars{
  position:absolute; bottom:10px; left:10px; color:#f59e0b; font-size:16px;
  background: rgba(255,255,255,.9); padding:6px 10px; border-radius:10px;
}
.mini-pill{
  position:absolute; top:10px; right:10px;
  background:#00cec9; color:#083344; font-weight:800; border-radius:999px; padding:6px 10px;
  box-shadow: 0 8px 18px rgba(0,206,201,.35);
}

/* ====== Responsive ====== */
@media (max-width: 1024px){
  .hero-inner{ grid-template-columns: 1fr; }
  .hero-visual{ order:-1; min-height: 280px; margin-bottom: 10px }
  .c1{ right: 20px } .c2{ right: 160px } .c3{ right: 100px }
}
@media (max-width: 768px){
  .trust-row{ grid-template-columns: 1fr 1fr; }
  .hero-visual{ display:none } /* Ẩn cụm ảnh trên mobile */
}
@media (max-width: 480px){
  .hero-actions .btn{ flex:1 }
  .hero-search{ padding-right: 10px }
}
</style>
