<template>
  <div class="sales-report-container">
    <div class="page-header">
      <h2>销售报表</h2>
    </div>
    
    <el-card class="sales-report-card">
      <div class="time-range-section">
        <el-form :inline="true" :model="timeRangeForm" class="time-range-form">
          <el-form-item label="时间范围">
            <el-date-picker
              v-model="timeRangeForm.dateRange"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              style="width: 240px"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleQuery">查询</el-button>
            <el-button @click="resetQuery">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <div class="stats-cards">
        <div class="stat-card" style="border-left: 4px solid #409EFF;">
          <div class="stat-header">
            <span class="stat-label">转化率</span>
          </div>
          <div class="stat-value">{{ conversionRate }}%</div>
        </div>
        <div class="stat-card" style="border-left: 4px solid #67C23A;">
          <div class="stat-header">
            <span class="stat-label">咨询量</span>
          </div>
          <div class="stat-value">{{ consultationCount }}</div>
        </div>
        <div class="stat-card" style="border-left: 4px solid #E6A23C;">
          <div class="stat-header">
            <span class="stat-label">跟进次数</span>
          </div>
          <div class="stat-value">{{ followUpCount }}</div>
        </div>
        <div class="stat-card" style="border-left: 4px solid #F56C6C;">
          <div class="stat-header">
            <span class="stat-label">回访次数</span>
          </div>
          <div class="stat-value">{{ visitCount }}</div>
        </div>
      </div>
      
      <el-tabs v-model="activeTab" class="report-tabs">
        <el-tab-pane label="转换率统计" name="conversion">
          <div class="chart-section">
            <h3>客户转化漏斗</h3>
            <div class="funnel-chart">
              <div class="funnel-item" v-for="(item, index) in conversionData" :key="index"
                :style="{ width: (100 - index * 18) + '%', backgroundColor: funnelColors[index] }">
                <div class="funnel-label">{{ item.name }}</div>
                <div class="funnel-value">{{ item.value }}人</div>
              </div>
            </div>
            <div class="funnel-rates">
              <div class="rate-item" v-for="(item, index) in conversionRates" :key="index">
                <span class="rate-from">{{ item.from }}</span>
                <span class="rate-arrow">→</span>
                <span class="rate-to">{{ item.to }}</span>
                <span class="rate-value">{{ item.rate }}</span>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="咨询统计" name="consultation">
          <div class="chart-section">
            <h3>咨询量趋势</h3>
            <div class="line-chart">
              <div class="chart-y-axis">
                <span>30</span><span>22</span><span>15</span><span>7</span><span>0</span>
              </div>
              <div class="chart-line-area">
                <svg class="line-svg" viewBox="0 0 500 200" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#409EFF" stop-opacity="0.3"/>
                      <stop offset="100%" stop-color="#409EFF" stop-opacity="0.02"/>
                    </linearGradient>
                  </defs>
                  <path :d="consultationAreaPath" fill="url(#lineGrad)"/>
                  <polyline :points="consultationLinePoints" fill="none" stroke="#409EFF" stroke-width="2.5" stroke-linejoin="round"/>
                  <circle v-for="(pt, i) in consultationPoints" :key="i" :cx="pt.x" :cy="pt.y" r="4" fill="#409EFF" stroke="#fff" stroke-width="2"/>
                </svg>
                <div class="line-labels">
                  <span v-for="(item, index) in consultationData" :key="index">{{ item.date }}</span>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="来源渠道统计" name="source">
          <div class="chart-section">
            <h3>营销渠道客户数量</h3>
            <div class="pie-chart-wrapper">
              <div class="donut-chart">
                <svg viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#E6E8EB" stroke-width="12"/>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#409EFF" stroke-width="12"
                    :stroke-dasharray="sourceSegments[0].dash" :stroke-dashoffset="sourceSegments[0].offset" transform="rotate(-90 60 60)"/>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#67C23A" stroke-width="12"
                    :stroke-dasharray="sourceSegments[1].dash" :stroke-dashoffset="sourceSegments[1].offset" transform="rotate(-90 60 60)"/>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#E6A23C" stroke-width="12"
                    :stroke-dasharray="sourceSegments[2].dash" :stroke-dashoffset="sourceSegments[2].offset" transform="rotate(-90 60 60)"/>
                  <circle cx="60" cy="60" r="50" fill="none" stroke="#F56C6C" stroke-width="12"
                    :stroke-dasharray="sourceSegments[3].dash" :stroke-dashoffset="sourceSegments[3].offset" transform="rotate(-90 60 60)"/>
                </svg>
                <div class="donut-center">
                  <span class="donut-value">{{ sourceTotal }}</span>
                  <span class="donut-label">总客户</span>
                </div>
              </div>
              <div class="pie-legend">
                <div class="legend-row" v-for="(item, index) in sourceData" :key="index">
                  <i :style="{ backgroundColor: pieColors[index] }"></i>
                  <span class="legend-text">{{ item.name }}</span>
                  <span class="legend-value">{{ item.value }}人</span>
                  <span class="legend-percent">{{ ((item.value / sourceTotal) * 100).toFixed(1) }}%</span>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="营销跟进统计" name="followUp">
          <div class="chart-section">
            <h3>销售人员跟进数量</h3>
            <div class="bar-chart-horizontal">
              <div class="h-bar-item" v-for="(item, index) in followUpData" :key="index">
                <span class="h-bar-label">{{ item.salesman }}</span>
                <div class="h-bar-track">
                  <div class="h-bar-fill" :style="{ width: (item.count / followUpMax * 100) + '%', backgroundColor: barColors[index % barColors.length] }"></div>
                </div>
                <span class="h-bar-value">{{ item.count }}次</span>
              </div>
            </div>
          </div>
        </el-tab-pane>
        
        <el-tab-pane label="回访统计" name="visit">
          <div class="chart-section">
            <h3>回访次数统计</h3>
            <div class="bar-chart-vertical">
              <div class="v-chart-area">
                <div class="v-chart-y">
                  <span>15</span><span>10</span><span>5</span><span>0</span>
                </div>
                <div class="v-chart-bars">
                  <div class="v-bar-group" v-for="(item, index) in visitData" :key="index">
                    <div class="v-bar" :style="{ height: (item.count / 15 * 100) + '%', backgroundColor: '#E6A23C' }">
                      <span class="v-bar-tip">{{ item.count }}</span>
                    </div>
                    <span class="v-bar-label">{{ item.date }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'

const timeRangeForm = reactive({
  dateRange: null as any
})

const activeTab = ref('conversion')

const conversionRate = ref(35.5)
const consultationCount = ref(120)
const followUpCount = ref(85)
const visitCount = ref(60)

const funnelColors = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C']
const pieColors = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C']
const barColors = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C']

const conversionData = ref([
  { name: '咨询', value: 120 },
  { name: '意向', value: 80 },
  { name: '预订', value: 50 },
  { name: '签约', value: 42 }
])

const conversionRates = computed(() => {
  const data = conversionData.value
  const rates = []
  for (let i = 0; i < data.length - 1; i++) {
    rates.push({
      from: data[i].name,
      to: data[i + 1].name,
      rate: ((data[i + 1].value / data[i].value) * 100).toFixed(1) + '%'
    })
  }
  return rates
})

const consultationData = ref([
  { date: '1月', count: 20 },
  { date: '2月', count: 25 },
  { date: '3月', count: 30 },
  { date: '4月', count: 22 },
  { date: '5月', count: 28 },
  { date: '6月', count: 18 }
])

const consultationPoints = computed(() => {
  const data = consultationData.value
  const maxVal = 30
  const w = 500
  const h = 200
  const padX = 40
  const padY = 20
  return data.map((item, i) => ({
    x: padX + (i / (data.length - 1)) * (w - padX * 2),
    y: padY + (1 - item.count / maxVal) * (h - padY * 2)
  }))
})

const consultationLinePoints = computed(() => {
  return consultationPoints.value.map(p => `${p.x},${p.y}`).join(' ')
})

const consultationAreaPath = computed(() => {
  const pts = consultationPoints.value
  if (pts.length === 0) return ''
  const h = 200
  let d = `M ${pts[0].x},${h} L ${pts[0].x},${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    d += ` L ${pts[i].x},${pts[i].y}`
  }
  d += ` L ${pts[pts.length - 1].x},${h} Z`
  return d
})

const sourceData = ref([
  { name: '电话咨询', value: 45 },
  { name: '网络咨询', value: 35 },
  { name: '转介绍', value: 25 },
  { name: '线下活动', value: 15 }
])

const sourceTotal = computed(() => sourceData.value.reduce((sum, item) => sum + item.value, 0))

const sourceSegments = computed(() => {
  const total = sourceTotal.value
  const circumference = 2 * Math.PI * 50
  let offset = 0
  return sourceData.value.map(item => {
    const dash = (item.value / total) * circumference
    const seg = { dash: `${dash} ${circumference - dash}`, offset: -offset }
    offset += dash
    return seg
  })
})

const followUpData = ref([
  { salesman: '张销售', count: 25 },
  { salesman: '李销售', count: 20 },
  { salesman: '王销售', count: 18 },
  { salesman: '赵销售', count: 22 }
])

const followUpMax = computed(() => Math.max(...followUpData.value.map(item => item.count)))

const visitData = ref([
  { date: '1月', count: 12 },
  { date: '2月', count: 15 },
  { date: '3月', count: 10 },
  { date: '4月', count: 13 },
  { date: '5月', count: 10 }
])

const handleQuery = () => {
  console.log('查询报表:', timeRangeForm)
}

const resetQuery = () => {
  timeRangeForm.dateRange = null
}
</script>

<style scoped>
.sales-report-container {
  width: 100%;
}

.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.sales-report-card {
  margin-bottom: 20px;
}

.time-range-section {
  margin-bottom: 20px;
}

.time-range-form {
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}

.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.06);
}

.stat-header {
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #909399;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
}

.report-tabs {
  margin-top: 20px;
}

.chart-section {
  padding: 20px 0;
}

.chart-section h3 {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 20px 0;
}

.funnel-chart {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  margin-bottom: 24px;
}

.funnel-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 24px;
  border-radius: 6px;
  color: #fff;
  font-size: 14px;
  transition: all 0.3s;
}

.funnel-item:hover {
  opacity: 0.9;
  transform: scale(1.02);
}

.funnel-label {
  font-weight: 600;
}

.funnel-value {
  font-weight: 500;
}

.funnel-rates {
  display: flex;
  justify-content: center;
  gap: 32px;
  flex-wrap: wrap;
}

.rate-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #606266;
}

.rate-arrow {
  color: #C0C4CC;
}

.rate-value {
  font-weight: 600;
  color: #409EFF;
}

.line-chart {
  display: flex;
  height: 240px;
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

.chart-line-area {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.line-svg {
  flex: 1;
  width: 100%;
}

.line-labels {
  display: flex;
  justify-content: space-around;
  padding-top: 8px;
}

.line-labels span {
  font-size: 11px;
  color: #909399;
}

.pie-chart-wrapper {
  display: flex;
  gap: 40px;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
}

.donut-chart {
  position: relative;
  width: 180px;
  height: 180px;
  flex-shrink: 0;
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
  font-size: 24px;
  font-weight: 700;
  color: #303133;
}

.donut-label {
  display: block;
  font-size: 12px;
  color: #909399;
}

.pie-legend {
  min-width: 200px;
}

.legend-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 0;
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
  color: #303133;
  font-weight: 500;
  min-width: 40px;
}

.legend-percent {
  font-size: 12px;
  color: #909399;
  min-width: 40px;
  text-align: right;
}

.bar-chart-horizontal {
  max-width: 600px;
}

.h-bar-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.h-bar-label {
  width: 60px;
  font-size: 13px;
  color: #606266;
  text-align: right;
}

.h-bar-track {
  flex: 1;
  height: 24px;
  background-color: #f5f7fa;
  border-radius: 4px;
  overflow: hidden;
}

.h-bar-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.6s ease;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 8px;
}

.h-bar-value {
  font-size: 13px;
  font-weight: 600;
  color: #303133;
  min-width: 50px;
}

.bar-chart-vertical {
  height: 260px;
}

.v-chart-area {
  display: flex;
  height: 100%;
}

.v-chart-y {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-right: 12px;
  font-size: 11px;
  color: #C0C4CC;
  text-align: right;
  min-width: 28px;
}

.v-chart-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  gap: 12px;
}

.v-bar-group {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
}

.v-bar {
  width: 32px;
  border-radius: 4px 4px 0 0;
  margin-top: auto;
  position: relative;
  transition: height 0.5s ease;
}

.v-bar-tip {
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 12px;
  font-weight: 600;
  color: #303133;
}

.v-bar-label {
  font-size: 11px;
  color: #909399;
  margin-top: 8px;
}

@media (max-width: 768px) {
  .time-range-form {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .stats-cards {
    grid-template-columns: 1fr 1fr;
  }
  
  .pie-chart-wrapper {
    flex-direction: column;
  }
}
</style>
