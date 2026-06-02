<template>
  <div class="home-container">
    <div class="welcome-section">
      <div class="welcome-left">
        <h1>欢迎回来，{{ userStore.userInfo.username }}</h1>
        <p>{{ currentDate }}</p>
      </div>
      <div class="welcome-right">
        <el-button type="primary" @click="navigateTo('/marketing/sales-follow-up')">
          <el-icon><Phone /></el-icon>
          销售跟进
        </el-button>
        <el-button @click="navigateTo('/marketing/room-status')">
          <el-icon><Grid /></el-icon>
          房态查看
        </el-button>
      </div>
    </div>

    <div class="stats-section">
      <el-row :gutter="16">
        <el-col :xs="12" :sm="6">
          <div class="stat-card" style="border-left: 4px solid #409EFF;">
            <div class="stat-header">
              <span class="stat-label">在住长者</span>
              <el-icon :size="24" color="#409EFF"><UserFilled /></el-icon>
            </div>
            <div class="stat-value">286</div>
            <div class="stat-footer">
              <span class="stat-trend up">↑ 3.2%</span>
              <span class="stat-compare">较上月</span>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6">
          <div class="stat-card" style="border-left: 4px solid #67C23A;">
            <div class="stat-header">
              <span class="stat-label">床位入住率</span>
              <el-icon :size="24" color="#67C23A"><House /></el-icon>
            </div>
            <div class="stat-value">87.5%</div>
            <div class="stat-footer">
              <span class="stat-trend up">↑ 2.1%</span>
              <span class="stat-compare">较上月</span>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6">
          <div class="stat-card" style="border-left: 4px solid #E6A23C;">
            <div class="stat-header">
              <span class="stat-label">本月咨询</span>
              <el-icon :size="24" color="#E6A23C"><ChatDotRound /></el-icon>
            </div>
            <div class="stat-value">52</div>
            <div class="stat-footer">
              <span class="stat-trend up">↑ 12.5%</span>
              <span class="stat-compare">较上月</span>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6">
          <div class="stat-card" style="border-left: 4px solid #F56C6C;">
            <div class="stat-header">
              <span class="stat-label">待回访</span>
              <el-icon :size="24" color="#F56C6C"><Phone /></el-icon>
            </div>
            <div class="stat-value">18</div>
            <div class="stat-footer">
              <span class="stat-trend down">↓ 5.3%</span>
              <span class="stat-compare">较上月</span>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>

    <el-row :gutter="16">
      <el-col :xs="24" :sm="16">
        <el-card class="section-card">
          <template #header>
            <div class="card-header">
              <span>入住趋势</span>
              <el-radio-group v-model="trendType" size="small">
                <el-radio-button label="week">本周</el-radio-button>
                <el-radio-button label="month">本月</el-radio-button>
                <el-radio-button label="year">本年</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div class="trend-chart">
            <div class="chart-y-axis">
              <span>100</span><span>75</span><span>50</span><span>25</span><span>0</span>
            </div>
            <div class="chart-bars">
              <div class="chart-bar-group" v-for="(item, index) in trendData" :key="index">
                <div class="bar-wrapper">
                  <div class="bar bar-primary" :style="{ height: item.value + '%' }"></div>
                  <div class="bar bar-secondary" :style="{ height: item.lastValue + '%' }"></div>
                </div>
                <span class="bar-label">{{ item.label }}</span>
              </div>
            </div>
          </div>
          <div class="chart-legend">
            <span class="legend-item"><i style="background:#409EFF;"></i>本期</span>
            <span class="legend-item"><i style="background:#E6E8EB;"></i>上期</span>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="8">
        <el-card class="section-card">
          <template #header>
            <div class="card-header">
              <span>护理等级分布</span>
            </div>
          </template>
          <div class="nursing-chart">
            <div class="donut-chart">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#E6E8EB" stroke-width="12"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#409EFF" stroke-width="12"
                  stroke-dasharray="94.2 220.5" stroke-dashoffset="0" transform="rotate(-90 60 60)"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#67C23A" stroke-width="12"
                  stroke-dasharray="62.8 251.9" stroke-dashoffset="-94.2" transform="rotate(-90 60 60)"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#E6A23C" stroke-width="12"
                  stroke-dasharray="47.1 267.6" stroke-dashoffset="-157" transform="rotate(-90 60 60)"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#F56C6C" stroke-width="12"
                  stroke-dasharray="110.5 204.2" stroke-dashoffset="-204.1" transform="rotate(-90 60 60)"/>
              </svg>
              <div class="donut-center">
                <span class="donut-value">286</span>
                <span class="donut-label">总人数</span>
              </div>
            </div>
            <div class="nursing-legend">
              <div class="legend-row">
                <i style="background:#409EFF;"></i>
                <span class="legend-text">自理</span>
                <span class="legend-value">30%</span>
              </div>
              <div class="legend-row">
                <i style="background:#67C23A;"></i>
                <span class="legend-text">介助</span>
                <span class="legend-value">20%</span>
              </div>
              <div class="legend-row">
                <i style="background:#E6A23C;"></i>
                <span class="legend-text">介护</span>
                <span class="legend-value">15%</span>
              </div>
              <div class="legend-row">
                <i style="background:#F56C6C;"></i>
                <span class="legend-text">特护</span>
                <span class="legend-value">35%</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="16" style="margin-top: 16px;">
      <el-col :xs="24" :sm="12">
        <el-card class="section-card">
          <template #header>
            <div class="card-header">
              <span>待办事项</span>
              <el-link type="primary" :underline="false">查看全部</el-link>
            </div>
          </template>
          <div class="todo-list">
            <div class="todo-item" v-for="(item, index) in todoItems" :key="index">
              <div class="todo-dot" :style="{ backgroundColor: item.color }"></div>
              <div class="todo-content">
                <span class="todo-text">{{ item.text }}</span>
                <span class="todo-time">{{ item.time }}</span>
              </div>
              <el-tag :type="item.tagType" size="small">{{ item.status }}</el-tag>
            </div>
          </div>
        </el-card>
      </el-col>
      <el-col :xs="24" :sm="12">
        <el-card class="section-card">
          <template #header>
            <div class="card-header">
              <span>最新动态</span>
              <el-link type="primary" :underline="false">查看全部</el-link>
            </div>
          </template>
          <div class="activity-list">
            <div class="activity-item" v-for="(item, index) in activities" :key="index">
              <div class="activity-dot" :style="{ backgroundColor: item.color }"></div>
              <div class="activity-content">
                <span class="activity-text">{{ item.text }}</span>
                <span class="activity-time">{{ item.time }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import {
  UserFilled,
  House,
  ChatDotRound,
  Phone,
  Grid
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const trendType = ref('month')

const trendData = ref([
  { label: '1月', value: 65, lastValue: 55 },
  { label: '2月', value: 72, lastValue: 60 },
  { label: '3月', value: 58, lastValue: 65 },
  { label: '4月', value: 80, lastValue: 70 },
  { label: '5月', value: 75, lastValue: 68 },
  { label: '6月', value: 88, lastValue: 72 },
  { label: '7月', value: 82, lastValue: 78 },
  { label: '8月', value: 90, lastValue: 80 },
  { label: '9月', value: 85, lastValue: 75 },
  { label: '10月', value: 78, lastValue: 82 },
  { label: '11月', value: 92, lastValue: 85 },
  { label: '12月', value: 95, lastValue: 88 }
])

const todoItems = ref([
  { text: '张三家属回访 - 意向客户跟进', time: '今天 10:00', status: '待处理', color: '#F56C6C', tagType: 'danger' },
  { text: '李四入住评估 - 护理等级评定', time: '今天 14:00', status: '进行中', color: '#E6A23C', tagType: 'warning' },
  { text: '王五合同续签 - 年度合同审核', time: '明天 09:00', status: '待处理', color: '#409EFF', tagType: '' },
  { text: '赵六健康评估 - 季度体检安排', time: '明天 15:00', status: '待处理', color: '#67C23A', tagType: 'success' },
  { text: '陈七退住办理 - 费用结算审核', time: '后天 10:00', status: '待处理', color: '#909399', tagType: 'info' }
])

const activities = ref([
  { text: '新客户张三完成入住登记', time: '10分钟前', color: '#67C23A' },
  { text: '李四完成护理等级评估，调整为介护二级', time: '30分钟前', color: '#409EFF' },
  { text: '3号楼201室维修工单已派发', time: '1小时前', color: '#E6A23C' },
  { text: '本月收费报表已生成', time: '2小时前', color: '#909399' },
  { text: '王五家属完成视频探视预约', time: '3小时前', color: '#409EFF' },
  { text: '系统完成每日数据备份', time: '6小时前', color: '#67C23A' }
])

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
</script>

<style scoped>
.home-container {
  width: 100%;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 20px 24px;
  background: linear-gradient(135deg, #1a3a5c 0%, #0d2137 100%);
  border-radius: 8px;
  color: #fff;
}

.welcome-section h1 {
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 4px 0;
}

.welcome-section p {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
}

.welcome-right {
  display: flex;
  gap: 12px;
}

.stats-section {
  margin-bottom: 16px;
}

.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
  transition: all 0.3s;
}

.stat-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.stat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  margin-bottom: 8px;
}

.stat-footer {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stat-trend {
  font-size: 13px;
  font-weight: 500;
}

.stat-trend.up {
  color: #67C23A;
}

.stat-trend.down {
  color: #F56C6C;
}

.stat-compare {
  font-size: 12px;
  color: #C0C4CC;
}

.section-card {
  border-radius: 8px;
}

.section-card :deep(.el-card__header) {
  padding: 16px 20px;
  border-bottom: 1px solid #f0f0f0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-header span {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.trend-chart {
  display: flex;
  height: 220px;
  padding: 10px 0;
}

.chart-y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-right: 12px;
  font-size: 11px;
  color: #C0C4CC;
  text-align: right;
  min-width: 28px;
}

.chart-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  gap: 8px;
}

.chart-bar-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.bar-wrapper {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 3px;
  width: 100%;
  justify-content: center;
}

.bar {
  width: 12px;
  border-radius: 3px 3px 0 0;
  transition: height 0.5s ease;
}

.bar-primary {
  background-color: #409EFF;
}

.bar-secondary {
  background-color: #E6E8EB;
}

.bar-label {
  font-size: 11px;
  color: #909399;
  margin-top: 8px;
}

.chart-legend {
  display: flex;
  justify-content: center;
  gap: 24px;
  padding-top: 8px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #909399;
}

.legend-item i {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
}

.nursing-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  padding: 10px 0;
}

.donut-chart {
  position: relative;
  width: 160px;
  height: 160px;
}

.donut-chart svg {
  width: 100%;
  height: 100%;
}

.donut-center {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
}

.donut-value {
  display: block;
  font-size: 22px;
  font-weight: 700;
  color: #303133;
}

.donut-label {
  display: block;
  font-size: 12px;
  color: #909399;
}

.nursing-legend {
  width: 100%;
}

.legend-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  border-bottom: 1px solid #f5f5f5;
}

.legend-row:last-child {
  border-bottom: none;
}

.legend-row i {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
}

.legend-text {
  flex: 1;
  font-size: 13px;
  color: #606266;
}

.legend-value {
  font-size: 13px;
  font-weight: 600;
  color: #303133;
}

.todo-list,
.activity-list {
  max-height: 280px;
  overflow-y: auto;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.todo-content {
  flex: 1;
  min-width: 0;
}

.todo-text {
  display: block;
  font-size: 13px;
  color: #303133;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.todo-time {
  display: block;
  font-size: 12px;
  color: #C0C4CC;
  margin-top: 2px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f5f5f5;
}

.activity-item:last-child {
  border-bottom: none;
}

.activity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 6px;
}

.activity-content {
  flex: 1;
}

.activity-text {
  display: block;
  font-size: 13px;
  color: #303133;
  line-height: 1.5;
}

.activity-time {
  display: block;
  font-size: 12px;
  color: #C0C4CC;
  margin-top: 2px;
}

@media (max-width: 768px) {
  .welcome-section {
    flex-direction: column;
    gap: 16px;
    align-items: flex-start;
  }
  
  .welcome-right {
    width: 100%;
  }
  
  .welcome-right .el-button {
    flex: 1;
  }
}
</style>
