<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <div class="logo">{{ $t('header.logo') }}</div>
      <nav class="nav-menu">
        <router-link to="/dashboard" class="nav-item" :class="{ active: isActive('AdminDashboard') }">
          <el-icon><Odometer /></el-icon> {{ $t('admin.dashboard') }}
        </router-link>
        <router-link to="/users" class="nav-item" :class="{ active: isActive('AdminUsers') }" v-if="isAdmin">
          <el-icon><User /></el-icon> {{ $t('admin.users') }}
        </router-link>
        <router-link to="/shops" class="nav-item" :class="{ active: isActive('AdminShops') }">
          <el-icon><Shop /></el-icon> {{ $t('admin.shops') }}
        </router-link>
        <router-link to="/orders" class="nav-item" :class="{ active: isActive('AdminOrders') }">
          <el-icon><Files /></el-icon> {{ $t('admin.orders') }}
        </router-link>
      </nav>
      <div class="logout-wrapper">
        <el-button type="danger" plain @click="handleLogout">{{ $t('admin.logout') }}</el-button>
      </div>
    </aside>
    
    <main class="main-content">
      <header class="top-bar">
        <h3>{{ tabTitle }}</h3>
        <div class="user-info">
          {{ $t('admin.welcome') }} {{ userStore.userInfo.username || 'Admin' }}
        </div>
        <el-button size="small" @click="toggleLang">{{ $t('header.lang') }}</el-button>
      </header>
      
      <div class="content-body">
         <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
         </router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useUserStore } from '@/store/user'
import { Odometer, User, Files, Shop } from '@element-plus/icons-vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter, useRoute } from 'vue-router'

const { t, locale } = useI18n()
const userStore = useUserStore()
const router = useRouter()
const route = useRoute()

const isAdmin = computed(() => userStore.userInfo.identity?.includes('admin'))

const isActive = (name) => route.name === name

const tabTitle = computed(() => {
  const titles = {
    AdminDashboard: t('admin.tab.dashboard'),
    AdminUsers: t('admin.tab.users'),
    AdminShops: t('admin.tab.shops'),
    AdminOrders: t('admin.tab.orders')
  }
  return titles[route.name] || 'Admin'
})

const handleLogout = () => {
  userStore.logout()
}

const toggleLang = () => {
  locale.value = locale.value === 'zh' ? 'en' : 'zh'
}
</script>

<style scoped lang="scss">
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: #f1f5f9;
  color: #334155;
  
  .sidebar {
    width: 250px;
    background: #1e293b;
    color: #fff;
    display: flex;
    flex-direction: column;
    position: sticky;
    top: 0;
    height: 100vh;
    
    .logo {
      height: 60px;
      display: flex;
      align-items: center;
      padding-left: 24px;
      font-size: 1.25rem;
      font-weight: 800;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      background: linear-gradient(to right, #60a5fa, #38bdf8);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    
    .nav-menu {
      flex: 1;
      padding: 24px 12px;
      
      .nav-item {
        display: flex;
        align-items: center;
        padding: 12px 16px;
        margin-bottom: 4px;
        cursor: pointer;
        transition: all 0.2s;
        gap: 12px;
        border-radius: 8px;
        color: #94a3b8;
        text-decoration: none;
        
        &:hover {
          background: rgba(255, 255, 255, 0.05);
          color: #fff;
        }
        
        &.active {
          background: #38bdf8;
          color: #fff;
          font-weight: 600;
        }
      }
    }
    
    .logout-wrapper {
      padding: 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      .el-button { width: 100%; }
    }
  }
  
  .main-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    
    .top-bar {
      height: 60px;
      background: #fff;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0 40px;
      box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 50;
      
      h3 { margin: 0; font-size: 1.125rem; font-weight: 600; color: #1e293b; }
      .user-info { font-size: 0.875rem; color: #64748b; font-weight: 500; }
    }
    
    .content-body {
      padding: 40px;
      max-width: 1400px;
      margin: 0 auto;
      width: 100%;
      box-sizing: border-box;
    }
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
