<template>
  <div class="home-container">
    <!-- 欢迎信息 -->
    <div class="welcome-section">
      <h1>欢迎回来，{{ userStore.userInfo.username }}！</h1>
      <p>{{ currentDate }}</p>
    </div>
    
    <!-- 数据概览 -->
    <div class="stats-section">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-info">
                <p class="stat-label">总用户数</p>
                <h3 class="stat-value">{{ stats.totalUsers }}</h3>
              </div>
              <div class="stat-icon user-icon">
                <el-icon :size="32"><User /></el-icon>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-info">
                <p class="stat-label">今日新增</p>
                <h3 class="stat-value">{{ stats.todayNew }}</h3>
              </div>
              <div class="stat-icon add-icon">
                <el-icon :size="32"><Plus /></el-icon>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-info">
                <p class="stat-label">活跃用户</p>
                <h3 class="stat-value">{{ stats.activeUsers }}</h3>
              </div>
              <div class="stat-icon active-icon">
                <el-icon :size="32"><View /></el-icon>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="stat-card">
            <div class="stat-content">
              <div class="stat-info">
                <p class="stat-label">系统状态</p>
                <h3 class="stat-value status-normal">正常</h3>
              </div>
              <div class="stat-icon status-icon">
                <el-icon :size="32"><Check /></el-icon>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
    
    <!-- 快捷操作 -->
    <div class="quick-actions">
      <h2>快捷操作</h2>
      <el-row :gutter="20">
        <el-col :span="4">
          <el-card class="action-card" @click="navigateTo('/user')">
            <div class="action-icon user-action">
              <el-icon :size="48"><User /></el-icon>
            </div>
            <p class="action-text">用户管理</p>
          </el-card>
        </el-col>
        <el-col :span="4">
          <el-card class="action-card" @click="navigateTo('/role')">
            <div class="action-icon role-action">
              <el-icon :size="48"><Key /></el-icon>
            </div>
            <p class="action-text">角色管理</p>
          </el-card>
        </el-col>
        <el-col :span="4">
          <el-card class="action-card" @click="navigateTo('/setting')">
            <div class="action-icon setting-action">
              <el-icon :size="48"><Setting /></el-icon>
            </div>
            <p class="action-text">系统设置</p>
          </el-card>
        </el-col>
        <el-col :span="4">
          <el-card class="action-card">
            <div class="action-icon report-action">
              <el-icon :size="48"><Document /></el-icon>
            </div>
            <p class="action-text">数据报表</p>
          </el-card>
        </el-col>
        <el-col :span="4">
          <el-card class="action-card">
            <div class="action-icon message-action">
              <el-icon :size="48"><ChatLineRound /></el-icon>
            </div>
            <p class="action-text">消息中心</p>
          </el-card>
        </el-col>
        <el-col :span="4">
          <el-card class="action-card">
            <div class="action-icon help-action">
              <el-icon :size="48"><QuestionFilled /></el-icon>
            </div>
            <p class="action-text">帮助中心</p>
          </el-card>
        </el-col>
      </el-row>
    </div>
    
    <!-- 数据图表 -->
    <div class="charts-section">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card class="chart-card">
            <template #header>
              <div class="card-header">
                <span>用户增长趋势</span>
              </div>
            </template>
            <div class="chart-container">
              <!-- 模拟图表 -->
              <div class="mock-chart trend-chart">
                <div class="chart-bar" style="height: 30%;"></div>
                <div class="chart-bar" style="height: 50%;"></div>
                <div class="chart-bar" style="height: 40%;"></div>
                <div class="chart-bar" style="height: 60%;"></div>
                <div class="chart-bar" style="height: 80%;"></div>
                <div class="chart-bar" style="height: 70%;"></div>
                <div class="chart-bar" style="height: 90%;"></div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card class="chart-card">
            <template #header>
              <div class="card-header">
                <span>用户分布</span>
              </div>
            </template>
            <div class="chart-container">
              <!-- 模拟饼图 -->
              <div class="mock-chart pie-chart">
                <div class="pie-segment" style="--size: 60%; --color: #409EFF;"></div>
                <div class="pie-segment" style="--size: 25%; --color: #67C23A;"></div>
                <div class="pie-segment" style="--size: 15%; --color: #E6A23C;"></div>
                <div class="pie-center">
                  <span>100%</span>
                </div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import {
  User,
  Plus,
  View,
  Check,
  Key,
  Setting,
  Document,
  ChatLineRound,
  QuestionFilled
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const stats = ref({
  totalUsers: 1234,
  todayNew: 23,
  activeUsers: 892,
  status: 'normal'
})

const currentDate = computed(() => {
  const now = new Date()
  return now.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
})

const navigateTo = (path: string) => {
  router.push(path)
}

onMounted(() => {
  // 模拟数据加载
  setTimeout(() => {
    stats.value = {
      totalUsers: 1234,
      todayNew: 23,
      activeUsers: 892,
      status: 'normal'
    }
  }, 500)
})
</script>

<style scoped>
.home-container {
  width: 100%;
}

.welcome-section {
  margin-bottom: 20px;
}

.welcome-section h1 {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.welcome-section p {
  font-size: 14px;
  color: #909399;
  margin: 0;
}

.stats-section {
  margin-bottom: 30px;
}

.stat-card {
  transition: all 0.3s;
  cursor: pointer;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.stat-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-info {
  flex: 1;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin: 0 0 8px 0;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.status-normal {
  color: #67C23A;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.user-icon {
  background-color: #409EFF;
}

.add-icon {
  background-color: #67C23A;
}

.active-icon {
  background-color: #E6A23C;
}

.status-icon {
  background-color: #F56C6C;
}

.quick-actions {
  margin-bottom: 30px;
}

.quick-actions h2 {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
}

.action-card {
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}

.action-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.action-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12px;
  color: #fff;
}

.user-action {
  background-color: #409EFF;
}

.role-action {
  background-color: #67C23A;
}

.setting-action {
  background-color: #E6A23C;
}

.report-action {
  background-color: #F56C6C;
}

.message-action {
  background-color: #909399;
}

.help-action {
  background-color: #C0C4CC;
}

.action-text {
  font-size: 14px;
  color: #303133;
  margin: 0;
}

.charts-section {
  margin-bottom: 20px;
}

.chart-card {
  height: 300px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header span {
  font-size: 16px;
  font-weight: 500;
  color: #303133;
}

.chart-container {
  height: calc(100% - 40px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.mock-chart {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  padding: 20px;
}

.trend-chart {
  gap: 10px;
}

.chart-bar {
  flex: 1;
  background-color: #409EFF;
  border-radius: 4px 4px 0 0;
  transition: height 0.5s ease;
}

.pie-chart {
  position: relative;
  width: 200px;
  height: 200px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pie-segment {
  position: absolute;
  width: 100%;
  height: 100%;
  clip-path: polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 50% 100%);
  background-color: var(--color);
  transform: rotate(calc((var(--size) / 100) * 360deg));
}

.pie-center {
  position: absolute;
  width: 80px;
  height: 80px;
  background-color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}
</style>