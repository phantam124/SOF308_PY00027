<template>
  <footer class="modern-footer">
    <div class="footer-wave"></div>
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-brand">
          <h3 class="logo">Shop</h3>
          <p class="slogan">Đồ chính hãng — Giá tốt mỗi ngày</p>
        </div>

        <div class="footer-links">
          <div class="links-column">
            <h4>Mua sắm</h4>
            <span class="link-item">Sản phẩm mới</span>
            <span class="link-item">Khuyến mãi</span>
            <span class="link-item">Bộ sưu tập</span>
            <span class="link-item">Bán chạy</span>
          </div>

          <div class="links-column">
            <h4>Dịch vụ</h4>
            <span class="link-item">Hướng dẫn mua hàng</span>
            <span class="link-item">Theo dõi đơn</span>
            <span class="link-item">Đổi trả & bảo hành</span>
            <span class="link-item">Thanh toán & vận chuyển</span>
          </div>

          <div class="links-column">
            <h4>Liên hệ</h4>
            <span class="link-item">Hotline: 1900 9999</span>
            <span class="link-item">Email: support@shop.vn</span>
            <span class="link-item">Giờ làm việc: 8:00–21:00</span>
            <span class="link-item">Địa chỉ: 123 Đường ABC, TP.HCM</span>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="social-links" aria-label="Kênh mạng xã hội (hiển thị biểu tượng)">
          <span class="social-icon" aria-label="Facebook"><i class="bi bi-facebook"></i></span>
          <span class="social-icon" aria-label="Twitter"><i class="bi bi-twitter-x"></i></span>
          <span class="social-icon" aria-label="Instagram"><i class="bi bi-instagram"></i></span>
          <span class="social-icon" aria-label="Github"><i class="bi bi-github"></i></span>
          <span class="social-icon" aria-label="Youtube"><i class="bi bi-youtube"></i></span>
        </div>
        <p class="copyright">
          &copy; 2025 Shop. Made with
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
/* Bootstrap Icons (chỉ để hiện icon, không phải link điều hướng) */
@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css");

.modern-footer {
  background: linear-gradient(135deg, #6c5ce7 0%, #5649c0 100%);
  color: #fff;
  position: relative;
  margin-top: 4rem;
}

.footer-wave {
  position: absolute;
  top: -50px;
  left: 0;
  width: 100%;
  height: 50px;
  background: url('data:image/svg+xml;utf8,<svg viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"><path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" fill="%236c5ce7" opacity=".25"/><path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" fill="%236c5ce7" opacity=".5"/><path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="%236c5ce7"/></svg>');
  background-size: cover;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 1.5rem 1.5rem;
}

.footer-content {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 3rem;
  margin-bottom: 2rem;
}

.footer-brand .logo {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.footer-brand .logo span {
  color: #a29bfe;
}

.footer-brand .slogan {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.95rem;
  line-height: 1.5;
}

.footer-links {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.links-column h4 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 1.2rem;
  position: relative;
  padding-bottom: 0.5rem;
}

.links-column h4::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 40px;
  height: 2px;
  background: #a29bfe;
}

/* text item thay cho <a> */
.link-item {
  display: block;
  color: rgba(255, 255, 255, 0.78);
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
  user-select: none;
  transition: transform .2s ease, color .2s ease;
}

.link-item:hover {
  color: #ffffff;
  transform: translateX(3px);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding-top: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}

.social-links {
  display: flex;
  gap: 1.1rem;
}

/* span icon thay cho <a> */
.social-icon {
  background: rgba(255, 255, 255, 0.12);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  transition: transform .2s ease, background .2s ease, color .2s ease;
}

.social-icon:hover {
  background: #ffffff;
  color: #6c5ce7;
  transform: translateY(-3px);
}

.copyright {
  color: rgba(255, 255, 255, 0.78);
  font-size: 0.9rem;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.copyright i {
  color: #fd79a8;
  font-size: 1rem;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .footer-links {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
  .social-icon {
    width: 36px;
    height: 36px;
    font-size: 1rem;
  }
}
</style>
