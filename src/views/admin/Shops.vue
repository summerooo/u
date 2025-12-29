<template>
  <div class="shops-container" v-loading="loading">
    <el-card class="table-card">
      <el-table :data="shops" style="width: 100%">
        <el-table-column prop="shopName" :label="$t('admin.columns.shopName') || 'Shop Name'" />
        <el-table-column prop="address" :label="$t('admin.columns.address') || 'Address'" />
        <el-table-column prop="businessStatus" :label="$t('admin.columns.status') || 'Status'">
          <template #default="scope">
            <el-tag :type="scope.row.businessStatus === 0 ? 'success' : 'warning'">
              {{ scope.row.businessStatus === 0 ? ($t('shop.status.open') || 'Open') : ($t('shop.status.pending') || 'Pending') }}
            </el-tag>
          </template>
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
const shops = ref([])
const total = ref(0)
const page = ref(1)
const limit = ref(10)

const fetchData = async () => {
  loading.value = true
  try {
    const res = await request.get('/admin/listShops', { params: { page: page.value, limit: limit.value } })
    shops.value = res.data
    total.value = res.total
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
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
