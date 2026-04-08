<template>
  <div class="public-sea-customer-container">
    <div class="page-header">
      <h2>公海客户</h2>
    </div>
    
    <el-card class="public-sea-customer-card">
      <!-- 搜索栏 -->
      <div class="search-section">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="客户名称">
            <el-input v-model="searchForm.customerName" placeholder="请输入客户名称" />
          </el-form-item>
          <el-form-item label="客户来源">
            <el-select v-model="searchForm.source" placeholder="请选择客户来源">
              <el-option label="全部" value="" />
              <el-option label="电话咨询" value="电话咨询" />
              <el-option label="网络咨询" value="网络咨询" />
              <el-option label="转介绍" value="转介绍" />
              <el-option label="线下活动" value="线下活动" />
            </el-select>
          </el-form-item>
          <el-form-item label="客户状态">
            <el-select v-model="searchForm.status" placeholder="请选择客户状态">
              <el-option label="全部" value="" />
              <el-option label="待跟进" value="待跟进" />
              <el-option label="跟进中" value="跟进中" />
              <el-option label="已转化" value="已转化" />
              <el-option label="已放弃" value="已放弃" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-form-item>
        </el-form>
      </div>
      
      <!-- 客户列表 -->
      <el-table :data="customerData" style="width: 100%">
        <el-table-column prop="id" label="客户编号" width="120" />
        <el-table-column prop="customerName" label="客户名称" />
        <el-table-column prop="source" label="客户来源" />
        <el-table-column prop="phone" label="手机号码" />
        <el-table-column prop="industry" label="客户行业" />
        <el-table-column prop="level" label="客户级别" width="100">
          <template #default="scope">
            <el-tag :type="getLevelType(scope.row.level)">
              {{ scope.row.level }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="客户状态" width="100">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="address" label="家庭住址" />
        <el-table-column prop="assignTo" label="分配营销人员" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="handleAssign(scope.row)">
              <el-icon><User /></el-icon>
              分配
            </el-button>
            <el-button size="small" @click="handleView(scope.row)">
              <el-icon><View /></el-icon>
              查看
            </el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <div class="pagination">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="pagination.total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>
    
    <!-- 分配营销人员对话框 -->
    <el-dialog
      v-model="assignDialogVisible"
      title="分配营销人员"
      width="500px"
    >
      <el-form
        :model="assignForm"
        :rules="assignRules"
        ref="assignFormRef"
        label-width="120px"
      >
        <el-form-item label="客户名称">
          <span>{{ selectedCustomer?.customerName }}</span>
        </el-form-item>
        <el-form-item prop="assignTo">
          <el-select v-model="assignForm.assignTo" placeholder="请选择营销人员">
            <el-option label="张销售" value="张销售" />
            <el-option label="李销售" value="李销售" />
            <el-option label="王销售" value="王销售" />
            <el-option label="赵销售" value="赵销售" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="assignDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitAssign">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 客户详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      :title="selectedCustomer ? `客户 ${selectedCustomer.id} 详情` : '客户详情'"
      width="600px"
    >
      <div v-if="selectedCustomer" class="customer-detail">
        <el-form label-width="150px">
          <el-form-item label="客户编号">
            <span>{{ selectedCustomer.id }}</span>
          </el-form-item>
          <el-form-item label="客户名称">
            <span>{{ selectedCustomer.customerName }}</span>
          </el-form-item>
          <el-form-item label="客户来源">
            <span>{{ selectedCustomer.source }}</span>
          </el-form-item>
          <el-form-item label="手机号码">
            <span>{{ selectedCustomer.phone }}</span>
          </el-form-item>
          <el-form-item label="客户行业">
            <span>{{ selectedCustomer.industry }}</span>
          </el-form-item>
          <el-form-item label="客户级别">
            <el-tag :type="getLevelType(selectedCustomer.level)">{{ selectedCustomer.level }}</el-tag>
          </el-form-item>
          <el-form-item label="客户状态">
            <el-tag :type="getStatusType(selectedCustomer.status)">{{ selectedCustomer.status }}</el-tag>
          </el-form-item>
          <el-form-item label="家庭住址">
            <span>{{ selectedCustomer.address }}</span>
          </el-form-item>
          <el-form-item label="分配营销人员">
            <span>{{ selectedCustomer.assignTo }}</span>
          </el-form-item>
          <el-form-item label="创建时间">
            <span>{{ selectedCustomer.createTime }}</span>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="detailDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { User, View, Search, Refresh } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  customerName: '',
  source: '',
  status: ''
})

// 客户数据
const customerData = ref([
  {
    id: 'KH20240101001',
    customerName: '张三',
    source: '电话咨询',
    phone: '13800138001',
    industry: '教育',
    level: 'A',
    status: '待跟进',
    address: '北京市朝阳区',
    assignTo: '',
    createTime: '2024-01-01 10:00:00'
  },
  {
    id: 'KH20240102002',
    customerName: '李四',
    source: '网络咨询',
    phone: '13900139002',
    industry: '医疗',
    level: 'B',
    status: '跟进中',
    address: '北京市海淀区',
    assignTo: '张销售',
    createTime: '2024-01-02 14:00:00'
  },
  {
    id: 'KH20240103003',
    customerName: '王五',
    source: '转介绍',
    phone: '13700137003',
    industry: '金融',
    level: 'A',
    status: '待跟进',
    address: '北京市西城区',
    assignTo: '',
    createTime: '2024-01-03 09:00:00'
  },
  {
    id: 'KH20240104004',
    customerName: '赵六',
    source: '线下活动',
    phone: '13600136004',
    industry: '科技',
    level: 'C',
    status: '已放弃',
    address: '北京市东城区',
    assignTo: '李销售',
    createTime: '2024-01-04 16:00:00'
  }
])

// 分页信息
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 4
})

// 分配营销人员
const assignDialogVisible = ref(false)
const assignFormRef = ref()
const selectedCustomer = ref<any>(null)

const assignForm = reactive({
  assignTo: ''
})

const assignRules = {
  assignTo: [
    { required: true, message: '请选择营销人员', trigger: 'blur' }
  ]
}

// 客户详情
const detailDialogVisible = ref(false)

// 获取级别类型
const getLevelType = (level: string) => {
  switch (level) {
    case 'A': return 'success'
    case 'B': return 'warning'
    case 'C': return 'info'
    default: return ''
  }
}

// 获取状态类型
const getStatusType = (status: string) => {
  switch (status) {
    case '待跟进': return 'info'
    case '跟进中': return 'warning'
    case '已转化': return 'success'
    case '已放弃': return 'danger'
    default: return ''
  }
}

// 搜索
const handleSearch = () => {
  console.log('搜索客户:', searchForm)
}

// 重置搜索
const resetSearch = () => {
  searchForm.customerName = ''
  searchForm.source = ''
  searchForm.status = ''
}

// 分配营销人员
const handleAssign = (customer: any) => {
  selectedCustomer.value = customer
  assignForm.assignTo = customer.assignTo || ''
  assignDialogVisible.value = true
}

// 提交分配
const handleSubmitAssign = async () => {
  if (!assignFormRef.value) return
  
  try {
    await assignFormRef.value.validate()
    
    if (selectedCustomer.value) {
      const index = customerData.value.findIndex(item => item.id === selectedCustomer.value.id)
      if (index !== -1) {
        customerData.value[index].assignTo = assignForm.assignTo
        ElMessage.success('分配成功')
      }
    }
    
    assignDialogVisible.value = false
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 查看客户详情
const handleView = (customer: any) => {
  selectedCustomer.value = customer
  detailDialogVisible.value = true
}

// 分页处理
const handleSizeChange = (size: number) => {
  pagination.pageSize = size
}

const handleCurrentChange = (current: number) => {
  pagination.currentPage = current
}
</script>

<style scoped>
.public-sea-customer-container {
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

.public-sea-customer-card {
  margin-bottom: 20px;
}

.search-section {
  margin-bottom: 20px;
}

.search-form {
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

.customer-detail {
  padding: 10px 0;
}

@media (max-width: 768px) {
  .search-form {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>