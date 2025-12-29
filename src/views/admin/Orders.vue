<template>
  <div class="orders-container" v-loading="loading">
    <el-card class="table-card">
      <el-table :data="orders" style="width: 100%">
        <el-table-column prop="orderNo" :label="$t('admin.columns.orderNo') || 'Order No'" />
        <el-table-column prop="userId" :label="$t('admin.columns.userId') || 'User ID'" />
        <el-table-column prop="orderStatus" :label="$t('admin.columns.status') || 'Status'">
          <template #default="scope">
             <el-tag :type="getStatusType(scope.row.orderStatus)">{{ getStatusName(scope.row.orderStatus) }}</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="payableAmount" :label="$t('admin.columns.amount') || 'Amount (¥)'">
          <template #default="scope">{{ (scope.row.payableAmount / 100).toFixed(2) }}</template>
        </el-table-column>
        <el-table-column prop="createdAt" :label="$t('admin.columns.createdAt') || 'Time'">
          <template #default="scope">{{ formatDate(scope.row.createdAt) }}</template>
        </el-table-column>
      </el-table>
      <div class="pagination-wrapper">
         <el-pagination
          v-model:current-page="page"
          v-model:page-size="limit"
          :page-sizes="[10, 20, 50]"
          layout="total, sizes, prev, pager, next"
          :total="total"
          @size-change="fetchData"
          @current-change="fetchData"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/api'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const loading = ref(false)
const orders = ref([])
const total = ref(0)
const page = ref(1)
const limit = ref(10)

const fetchData = async () => {
  loading.value = true
  try {
    const res = await request.get('/admin/listOrders', { params: { page: page.value, limit: limit.value } })
    orders.value = res.data
    total.value = res.total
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
  fetchData()
})
</script>

<style scoped>
.table-card {
  border: none;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border-radius: 16px;
}
.pagination-wrapper {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
