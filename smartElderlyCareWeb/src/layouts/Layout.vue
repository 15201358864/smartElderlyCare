<template>
  <div class="layout-container">
    <div class="layout-header">
      <div class="header-left">
        <div class="logo-area">
          <div class="logo-icon">
            <el-icon :size="28" color="#409EFF"><Monitor /></el-icon>
          </div>
          <div class="logo-text" v-show="!isCollapse">
            <span class="logo-title">医康养护机构管理系统</span>
            <span class="logo-sub">智慧健康养老大数据服务云平台</span>
          </div>
        </div>
      </div>
      <div class="header-right">
        <div class="header-notice">
          <el-badge :value="3" :max="99">
            <el-icon :size="20"><Bell /></el-icon>
          </el-badge>
        </div>
        <el-dropdown>
          <div class="user-info">
            <el-avatar :size="32" style="background-color: #409EFF;">
              {{ userStore.userInfo.username?.charAt(0)?.toUpperCase() }}
            </el-avatar>
            <span class="username">{{ userStore.userInfo.username }}</span>
            <el-icon :size="14"><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>
                <el-icon><User /></el-icon>
                <span>个人中心</span>
              </el-dropdown-item>
              <el-dropdown-item>
                <el-icon><Setting /></el-icon>
                <span>系统设置</span>
              </el-dropdown-item>
              <el-dropdown-item divided @click="handleLogout">
                <el-icon><SwitchButton /></el-icon>
                <span>退出登录</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
    <div class="layout-body">
      <el-aside :width="isCollapse ? '64px' : '220px'" class="aside">
        <div class="collapse-toggle" @click="toggleCollapse">
          <el-icon :size="18">
            <Fold v-if="!isCollapse" />
            <Expand v-else />
          </el-icon>
        </div>
        <el-menu
          :default-active="activeMenu"
          class="side-menu"
          @select="handleMenuSelect"
          :collapse="isCollapse"
          background-color="#0a1929"
          text-color="rgba(255,255,255,0.7)"
          active-text-color="#409EFF"
          :router="true"
        >
          <template v-for="route in routes" :key="route.path">
            <el-sub-menu v-if="route.children && route.children.length > 0" :index="route.path">
              <template #title>
                <el-icon :size="18"><component :is="route.meta.icon" /></el-icon>
                <span>{{ route.meta.title }}</span>
              </template>
              <el-menu-item
                v-for="childRoute in route.children"
                :key="childRoute.path"
                :index="`${route.path}/${childRoute.path}`"
              >
                <el-icon :size="16"><component :is="childRoute.meta.icon" /></el-icon>
                <span>{{ childRoute.meta.title }}</span>
              </el-menu-item>
            </el-sub-menu>
            <el-menu-item v-else :index="route.path">
              <el-icon :size="18"><component :is="route.meta.icon" /></el-icon>
              <template #title>{{ route.meta.title }}</template>
            </el-menu-item>
          </template>
        </el-menu>
      </el-aside>
      <div class="main-container">
        <div class="breadcrumb-bar">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
          </el-breadcrumb>
          <div class="breadcrumb-right">
            <span class="current-time">{{ currentTime }}</span>
          </div>
        </div>
        <el-main class="content">
          <router-view />
        </el-main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import {
  House,
  User,
  Key,
  Setting,
  Menu,
  ArrowDown,
  SwitchButton,
  TrendCharts,
  Timer,
  Grid,
  UserFilled,
  Document,
  Promotion,
  Money,
  DataAnalysis,
  Monitor,
  Bell,
  Fold,
  Expand,
  FirstAidKit,
  Calendar,
  Tickets,
  DataBoard,
  Opportunity,
  List,
  Avatar,
  Phone,
  ChatDotRound,
  PieChart,
  Histogram,
  Notebook,
  Briefcase,
  Stamp,
  Collection,
  EditPen,
  Search,
  Download,
  Upload,
  VideoCamera,
  Promotion
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const isCollapse = ref(false)
const currentTime = ref('')

const routes = computed(() => {
  return router.getRoutes().find(r => r.name === 'Layout')?.children || []
})

const activeMenu = computed(() => {
  return route.path
})

const toggleCollapse = () => {
  isCollapse.value = !isCollapse.value
}

const handleMenuSelect = (key: string) => {
  router.push(key)
}

const handleLogout = () => {
  userStore.logout()
  router.push('/login')
}

let timer: ReturnType<typeof setInterval>

const updateTime = () => {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  const hours = String(now.getHours()).padStart(2, '0')
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const seconds = String(now.getSeconds()).padStart(2, '0')
  const weekDays = ['日', '一', '二', '三', '四', '五', '六']
  const weekDay = weekDays[now.getDay()]
  currentTime.value = `${year}-${month}-${day} 星期${weekDay} ${hours}:${minutes}:${seconds}`
}

onMounted(() => {
  if (!userStore.isLoggedIn) {
    router.push('/login')
  }
  updateTime()
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
.layout-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
}

.layout-header {
  height: 56px;
  background: linear-gradient(135deg, #1a3a5c 0%, #0d2137 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.header-left {
  display: flex;
  align-items: center;
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: rgba(64, 158, 255, 0.15);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: 1px;
  line-height: 1.2;
}

.logo-sub {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.2;
  margin-top: 2px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 24px;
}

.header-notice {
  cursor: pointer;
  color: rgba(255, 255, 255, 0.8);
  display: flex;
  align-items: center;
}

.header-notice:hover {
  color: #ffffff;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.user-info:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.username {
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
}

.user-info .el-icon {
  color: rgba(255, 255, 255, 0.6);
}

.layout-body {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.aside {
  background-color: #0a1929;
  transition: width 0.3s;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.collapse-toggle {
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.5);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  transition: all 0.2s;
}

.collapse-toggle:hover {
  color: #409EFF;
  background-color: rgba(64, 158, 255, 0.08);
}

.side-menu {
  flex: 1;
  border-right: none !important;
  overflow-y: auto;
}

.side-menu::-webkit-scrollbar {
  width: 4px;
}

.side-menu::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 2px;
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: #f0f2f5;
}

.breadcrumb-bar {
  height: 40px;
  background-color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  border-bottom: 1px solid #e8e8e8;
}

.breadcrumb-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.current-time {
  font-size: 13px;
  color: #909399;
}

.content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

@media (max-width: 768px) {
  .aside {
    position: fixed;
    left: 0;
    top: 56px;
    height: calc(100vh - 56px);
    z-index: 100;
  }
  
  .logo-text {
    display: none;
  }
  
  .header-right .username {
    display: none;
  }
}
</style>
