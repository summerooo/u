<template>
  <div class="users-container" v-loading="loading">
    <el-card class="table-card">
      <el-table :data="users" style="width: 100%">
        <el-table-column prop="username" :label="$t('admin.dialog.username')" />
        <el-table-column prop="phone" :label="$t('admin.dialog.phone')" />
        <el-table-column prop="identity" :label="$t('admin.dialog.roles')">
          <template #default="scope">
            {{ formatIdentity(scope.row.identity) }}
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" :label="$t('admin.columns.registeredAt')">
          <template #default="scope">{{ formatDate(scope.row.createdAt) }}</template>
        </el-table-column>
        <el-table-column :label="$t('admin.columns.manage')" width="120">
          <template #default="scope">
            <el-button type="primary" size="small" :icon="Edit" circle @click="handleEdit(scope.row)" />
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

    <el-dialog v-model="editDialogVisible" :title="$t('admin.dialog.title')" width="500px">
      <el-form :model="editForm" label-width="100px">
        <el-form-item :label="$t('admin.dialog.username')">
          <el-input v-model="editForm.username" />
        </el-form-item>
        <el-form-item :label="$t('admin.dialog.phone')">
          <el-input v-model="editForm.phone" />
        </el-form-item>
        <el-form-item :label="$t('admin.dialog.roles')">
          <el-checkbox-group v-model="editForm.identity">
              <el-checkbox label="consumer">{{ $t('admin.role.consumer') }}</el-checkbox>
              <el-checkbox label="merchant">{{ $t('admin.role.merchant') }}</el-checkbox>
              <el-checkbox label="admin">{{ $t('admin.role.admin') }}</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="editDialogVisible = false">{{ $t('common.cancel') }}</el-button>
          <el-button type="primary" @click="submitEdit">{{ $t('common.confirm') }}</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '@/api'
import { useI18n } from 'vue-i18n'
import { Edit } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const { t } = useI18n()
const loading = ref(false)
const users = ref([])
const total = ref(0)
const page = ref(1)
const limit = ref(10)

const editDialogVisible = ref(false)
const editForm = ref({
  id: '',
  username: '',
  phone: '',
  identity: []
})

const fetchData = async () => {
  loading.value = true
  try {
    const res = await request.get('/admin/listUsers', { params: { page: page.value, limit: limit.value } })
    users.value = res.data.data
    total.value = res.data.total
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

const handleEdit = (row) => {
  editForm.value = {
    id: row._id,
    username: row.username,
    phone: row.phone,
    identity: [...row.identity]
  }
  editDialogVisible.value = true
}

const submitEdit = async () => {
  try {
    await request.post('/admin/updateUser', editForm.value)
    ElMessage.success(t('admin.updateSuccess'))
    editDialogVisible.value = false
    fetchData()
  } catch (e) {
    ElMessage.error(e.message || t('admin.updateFailed'))
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleString()
}

const formatIdentity = (roles) => {
  if (!roles) return ''
  return roles.map(r => t(`admin.role.${r}`) || r).join(', ')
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
