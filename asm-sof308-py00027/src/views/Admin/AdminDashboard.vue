<template>
  <div class="admin-dashboard">
    <div class="stats-grid">
      <div class="stat-card revenue">
        <div class="card-icon">
          <i class="bi bi-currency-dollar"></i>
        </div>
        <div class="card-info">
          <p class="card-label">Tổng Doanh thu</p>
          <h3 class="card-value">{{ formatCurrency(totalRevenue) }}</h3>
        </div>
      </div>
      <div class="stat-card orders">
        <div class="card-icon">
          <i class="bi bi-bag-check-fill"></i>
        </div>
        <div class="card-info">
          <p class="card-label">Tổng Đơn hàng</p>
          <h3 class="card-value">{{ totalOrders }}</h3>
        </div>
      </div>
      <div class="stat-card products">
        <div class="card-icon">
          <i class="bi bi-box-seam-fill"></i>
        </div>
        <div class="card-info">
          <p class="card-label">Tổng Sản phẩm</p>
          <h3 class="card-value">{{ totalProducts }}</h3>
        </div>
      </div>
      <div class="stat-card users">
        <div class="card-icon">
          <i class="bi bi-people-fill"></i>
        </div>
        <div class="card-info">
          <p class="card-label">Tổng Người dùng</p>
          <h3 class="card-value">{{ totalUsers }}</h3>
        </div>
      </div>
    </div>

    <div class="chart-section">
      <h3 class="section-title">Biểu đồ Doanh số</h3>
      <div class="chart-container">
        <canvas id="salesChart"></canvas>
      </div>
    </div>

    <div class="recent-activities-section">
      <h3 class="section-title">Đơn hàng gần đây</h3>
      <div class="card">
        <table class="recent-table">
          <thead>
            <tr>
              <th>ID Đơn hàng</th>
              <th>Khách hàng</th>
              <th>Ngày</th>
              <th>Trạng thái</th>
              <th>Tổng tiền</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="order in recentOrders" :key="order.id">
              <td>#{{ order.id }}</td>
              <td>{{ order.customer }}</td>
              <td>{{ order.date }}</td>
              <td>
                <span :class="['status-badge', order.status.toLowerCase()]">
                  {{ order.status }}
                </span>
              </td>
              <td>{{ formatCurrency(order.total) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import Chart from 'chart.js/auto';

// Dữ liệu mẫu (sẽ được thay thế bằng dữ liệu từ API)
const totalRevenue = ref(150000000);
const totalOrders = ref(1250);
const totalProducts = ref(580);
const totalUsers = ref(7500);

const recentOrders = ref([
  { id: '1001', customer: 'Nguyễn Văn A', date: '2024-08-01', status: 'Đã giao', total: 500000 },
  { id: '1002', customer: 'Trần Thị B', date: '2024-08-01', status: 'Đang xử lý', total: 750000 },
  { id: '1003', customer: 'Lê Văn C', date: '2024-07-31', status: 'Đã hủy', total: 200000 },
  { id: '1004', customer: 'Phạm Thị D', date: '2024-07-30', status: 'Đã giao', total: 1200000 },
  { id: '1005', customer: 'Hoàng Văn E', date: '2024-07-29', status: 'Đã giao', total: 350000 },
]);

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
};

// Khởi tạo biểu đồ khi component được mounted
onMounted(() => {
  const ctx = document.getElementById('salesChart').getContext('2d');
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['T1', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'T8'],
      datasets: [{
        label: 'Doanh thu (triệu VND)',
        data: [12, 19, 3, 5, 2, 3, 15, 20],
        borderColor: '#0d1a49',
        backgroundColor: 'rgba(13, 26, 73, 0.2)',
        tension: 0.4,
        fill: true,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
        }
      }
    }
  });
});
</script>

<style scoped>
.admin-dashboard {
  padding: 2rem;
  font-family: 'Arial', sans-serif;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
}
.stat-card {
  background: white;
  border-radius: 10px;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}
.stat-card:hover {
  transform: translateY(-5px);
}
.card-icon {
  font-size: 2.5rem;
  padding: 0.8rem;
  border-radius: 50%;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
}
.revenue .card-icon { background-color: #ffc107; }
.orders .card-icon { background-color: #28a745; }
.products .card-icon { background-color: #007bff; }
.users .card-icon { background-color: #dc3545; }
.card-info {
  line-height: 1.2;
}
.card-label {
  font-size: 1rem;
  color: #6c757d;
  margin-bottom: 0.25rem;
}
.card-value {
  font-size: 1.8rem;
  font-weight: 700;
  color: #0d1a49;
}
.section-title {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #0d1a49;
}
.chart-section, .recent-activities-section {
  background: white;
  border-radius: 10px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
}
.chart-container {
  height: 300px;
  width: 100%;
}
.recent-table {
  width: 100%;
  border-collapse: collapse;
}
.recent-table th, .recent-table td {
  text-align: left;
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
}
.recent-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  color: #343a40;
}
.status-badge {
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
}
.status-badge.đã-giao {
  background-color: #d4edda;
  color: #155724;
}
.status-badge.đang-xử-lý {
  background-color: #fff3cd;
  color: #856404;
}
.status-badge.đã-hủy {
  background-color: #f8d7da;
  color: #721c24;
}
</style>