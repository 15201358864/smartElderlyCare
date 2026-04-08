<template>
  <div class="sales-report-container">
    <div class="page-header">
      <h2>销售报表</h2>
    </div>
    
    <el-card class="sales-report-card">
      <!-- 时间范围选择 -->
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
      
      <!-- 统计卡片 -->
      <div class="stats-cards">
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-value">{{ conversionRate }}%</div>
            <div class="stat-label">转化率</div>
          </div>
        </el-card>
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-value">{{ consultationCount }}</div>
            <div class="stat-label">咨询量</div>
          </div>
        </el-card>
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-value">{{ followUpCount }}</div>
            <div class="stat-label">跟进次数</div>
          </div>
        </el-card>
        <el-card class="stat-card">
          <div class="stat-content">
            <div class="stat-value">{{ visitCount }}</div>
            <div class="stat-label">回访次数</div>
          </div>
        </el-card>
      </div>
      
      <!-- 报表内容 -->
      <el-tabs v-model="activeTab" class="report-tabs">
        <!-- 转换率统计 -->
        <el-tab-pane label="转换率统计" name="conversion">
          <div class="chart-container">
            <h3>客户转化漏斗</h3>
            <el-chart :data="conversionData" type="funnel">
              <el-chart-coord type="rect" :transpose="true" :region="[0.2, 0.1, 0.8, 0.9]" />
              <el-chart-series :type="'funnel'" :data="conversionData" :color="['#409EFF', '#67C23A', '#E6A23C', '#F56C6C']" />
              <el-chart-tooltip />
            </el-chart>
          </div>
        </el-tab-pane>
        
        <!-- 咨询统计 -->
        <el-tab-pane label="咨询统计" name="consultation">
          <div class="chart-container">
            <h3>咨询量趋势</h3>
            <el-chart :data="consultationData" type="line">
              <el-chart-coord />
              <el-chart-series :type="'line'" :x-field="'date'" :y-field="'count'" :color="'#409EFF'" />
              <el-chart-tooltip />
              <el-chart-x-axis />
              <el-chart-y-axis />
            </el-chart>
          </div>
        </el-tab-pane>
        
        <!-- 来源渠道统计 -->
        <el-tab-pane label="来源渠道统计" name="source">
          <div class="chart-container">
            <h3>营销渠道客户数量</h3>
            <el-chart :data="sourceData" type="pie">
              <el-chart-coord type="polar" :radius="[0, 0.8]" />
              <el-chart-series :type="'pie'" :data-field="'value'" :category-field="'name'" />
              <el-chart-tooltip />
              <el-chart-legend />
            </el-chart>
          </div>
        </el-tab-pane>
        
        <!-- 营销跟进统计 -->
        <el-tab-pane label="营销跟进统计" name="followUp">
          <div class="chart-container">
            <h3>销售人员跟进数量</h3>
            <el-chart :data="followUpData" type="bar">
              <el-chart-coord />
              <el-chart-series :type="'bar'" :x-field="'salesman'" :y-field="'count'" :color="'#67C23A'" />
              <el-chart-tooltip />
              <el-chart-x-axis />
              <el-chart-y-axis />
            </el-chart>
          </div>
        </el-tab-pane>
        
        <!-- 回访统计 -->
        <el-tab-pane label="回访统计" name="visit">
          <div class="chart-container">
            <h3>回访次数统计</h3>
            <el-chart :data="visitData" type="bar">
              <el-chart-coord />
              <el-chart-series :type="'bar'" :x-field="'date'" :y-field="'count'" :color="'#E6A23C'" />
              <el-chart-tooltip />
              <el-chart-x-axis />
              <el-chart-y-axis />
            </el-chart>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Search, Refresh } from '@element-plus/icons-vue'

// 时间范围表单
const timeRangeForm = reactive({
  dateRange: null as any
})

// 活跃标签
const activeTab = ref('conversion')

// 统计数据
const conversionRate = ref(35.5)
const consultationCount = ref(120)
const followUpCount = ref(85)
const visitCount = ref(60)

// 转换率数据
const conversionData = ref([
  { name: '咨询', value: 120 },
  { name: '意向', value: 80 },
  { name: '预订', value: 50 },
  { name: '签约', value: 42 }
])

// 咨询统计数据
const consultationData = ref([
  { date: '1月', count: 20 },
  { date: '2月', count: 25 },
  { date: '3月', count: 30 },
  { date: '4月', count: 22 },
  { date: '5月', count: 23 }
])

// 来源渠道数据
const sourceData = ref([
  { name: '电话咨询', value: 45 },
  { name: '网络咨询', value: 35 },
  { name: '转介绍', value: 25 },
  { name: '线下活动', value: 15 }
])

// 营销跟进数据
const followUpData = ref([
  { salesman: '张销售', count: 25 },
  { salesman: '李销售', count: 20 },
  { salesman: '王销售', count: 18 },
  { salesman: '赵销售', count: 22 }
])

// 回访统计数据
const visitData = ref([
  { date: '1月', count: 12 },
  { date: '2月', count: 15 },
  { date: '3月', count: 10 },
  { date: '4月', count: 13 },
  { date: '5月', count: 10 }
])

// 查询
const handleQuery = () => {
  console.log('查询报表:', timeRangeForm)
}

// 重置查询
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
  text-align: center;
  padding: 20px;
}

.stat-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #409EFF;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #606266;
}

.report-tabs {
  margin-top: 20px;
}

.chart-container {
  margin-top: 20px;
  height: 400px;
}

.chart-container h3 {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
}

@media (max-width: 768px) {
  .time-range-form {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .stats-cards {
    grid-template-columns: 1fr;
  }
  
  .chart-container {
    height: 300px;
  }
}
</style>