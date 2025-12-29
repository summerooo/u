<template>
  <div class="dashboard-container" v-loading="loading">
    <div class="stats-grid">
      <el-card class="stat-card">
        <template #header><div class="card-header"><span>{{ $t('admin.dashboard_stats.users') || 'Total Users' }}</span></div></template>
        <div class="stat-value">{{ stats.userCount || 0 }}</div>
        <div class="stat-diff">{{ $t('admin.dashboard_stats.users_desc') || 'Total registered users' }}</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header><div class="card-header"><span>{{ $t('admin.dashboard_stats.shops') || 'Total Shops' }}</span></div></template>
        <div class="stat-value">{{ stats.shopCount || 0 }}</div>
        <div class="stat-diff">{{ $t('admin.dashboard_stats.shops_desc') || 'Active unmanned shops' }}</div>
      </el-card>
      
      <el-card class="stat-card">
        <template #header><div class="card-header"><span>{{ $t('admin.dashboard_stats.orders') || 'Total Orders' }}</span></div></template>
        <div class="stat-value">{{ stats.orderCount || 0 }}</div>
        <div class="stat-diff">{{ $t('admin.dashboard_stats.orders_desc') || 'Processed orders' }}</div>
      </el-card>
    </div>

    <el-card class="table-card">
      <template #header><span>{{ $t('admin.recent_orders') || 'Recent Orders' }}</span></template>
      <el-table :data="orders" style="width: 100%">
        <el-table-column prop="orderNo" :label="$t('admin.columns.orderNo') || 'Order No'" />
        <el-table-column prop="totalMinutes" :label="$t('admin.columns.duration') || 'Duration (min)'" />
        <el-table-column prop="orderStatus" :label="$t('admin.columns.status') || 'Status'">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.orderStatus)">{{ getStatusName(scope.row.orderStatus) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" :label="$t('admin.columns.createdAt') || 'Created At'">
          <template #default="scope">{{ formatDate(scope.row.createdAt) }}</template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/api'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const loading = ref(false)
const stats = ref({})
const orders = ref([])

const fetchDashboard = async () => {
  loading.value = true
  try {
    const resStats = await request.get('/admin/dashboardStats')
    stats.value = resStats.data // Verify response structure: admin.js returns { data: { userCount... } }
    
    const resOrders = await request.get('/admin/listOrders', { params: { limit: 5 } })
    orders.value = resOrders.data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleString()
}

const getStatusName = (status) => {
  const keys = ['pending', 'processing', 'early_end', 'auto_end', 'cancelled', 'no_show', 'exception', 'refunded']
  return t(`order.status.${keys[status]}`) || 'Unknown'
}

const getStatusType = (status) => {
  const types = ['info', 'primary', 'success', 'success', 'danger', 'info', 'warning', 'danger']
  return types[status] || ''
}

onMounted(() => {
  fetchDashboard()
})
</script>

<style scoped lang="scss">
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin-bottom: 40px;
  
  .stat-card {
    border: none;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    border-radius: 16px;
    
    .stat-value {
      font-size: 2.5rem;
      font-weight: 800;
      margin: 8px 0;
      color: #1e293b;
    }
    .stat-diff {
      font-size: 0.875rem;
      color: #64748b;
    }
  }
}

.table-card {
  border: none;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border-radius: 16px;
  overflow: hidden;
  
  :deep(.el-card__header) {
    border-bottom: 1px solid #f1f5f9;
    font-weight: 600;
    color: #1e293b;
  }
}
</style>
