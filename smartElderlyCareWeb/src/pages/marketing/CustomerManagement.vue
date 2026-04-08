<template>
  <div class="customer-management-container">
    <div class="page-header">
      <h2>客户管理</h2>
    </div>
    
    <el-card class="customer-management-card">
      <!-- 搜索栏 -->
      <div class="search-section">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="客户姓名">
            <el-input v-model="searchForm.name" placeholder="请输入客户姓名" />
          </el-form-item>
          <el-form-item label="联系方式">
            <el-input v-model="searchForm.phone" placeholder="请输入联系方式" />
          </el-form-item>
          <el-form-item label="长者姓名">
            <el-input v-model="searchForm.elderlyName" placeholder="请输入长者姓名" />
          </el-form-item>
          <el-form-item label="销售员">
            <el-select v-model="searchForm.salesman" placeholder="请选择销售员">
              <el-option label="全部" value="" />
              <el-option label="张三" value="张三" />
              <el-option label="李四" value="李四" />
              <el-option label="王五" value="王五" />
            </el-select>
          </el-form-item>
          <el-form-item label="咨询方式">
            <el-select v-model="searchForm.consultationMethod" placeholder="请选择咨询方式">
              <el-option label="全部" value="" />
              <el-option label="电话" value="电话" />
              <el-option label="线上" value="线上" />
              <el-option label="线下" value="线下" />
            </el-select>
          </el-form-item>
          <el-form-item label="咨询意向">
            <el-select v-model="searchForm.intention" placeholder="请选择咨询意向">
              <el-option label="全部" value="" />
              <el-option label="高" value="high" />
              <el-option label="中" value="medium" />
              <el-option label="低" value="low" />
            </el-select>
          </el-form-item>
          <el-form-item label="媒介渠道">
            <el-select v-model="searchForm.channel" placeholder="请选择媒介渠道">
              <el-option label="全部" value="" />
              <el-option label="微信" value="微信" />
              <el-option label="百度" value="百度" />
              <el-option label="抖音" value="抖音" />
              <el-option label="朋友介绍" value="朋友介绍" />
            </el-select>
          </el-form-item>
          <el-form-item label="咨询日期">
            <el-date-picker
              v-model="searchForm.consultationDate"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              style="width: 240px"
            />
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="searchForm.status" placeholder="请选择状态">
              <el-option label="全部" value="" />
              <el-option label="待处理" value="待处理" />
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
        <div class="action-buttons">
          <el-button type="primary" @click="handleAddCustomer">
            <el-icon><Plus /></el-icon>
            新增客户
          </el-button>
          <el-button @click="handleExport">
            <el-icon><Download /></el-icon>
            导出数据
          </el-button>
        </div>
      </div>
      
      <!-- 客户列表 -->
      <el-table :data="customerData" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="客户姓名" />
        <el-table-column prop="phone" label="联系方式" />
        <el-table-column prop="elderlyName" label="长者姓名" />
        <el-table-column prop="salesman" label="销售员" />
        <el-table-column prop="consultationMethod" label="咨询方式" />
        <el-table-column prop="intention" label="咨询意向" width="100">
          <template #default="scope">
            <el-tag :type="getIntentionType(scope.row.intention)">
              {{ scope.row.intention === 'high' ? '高' : scope.row.intention === 'medium' ? '中' : '低' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="channel" label="媒介渠道" />
        <el-table-column prop="consultationDate" label="咨询日期" width="180" />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="handleWriteFollowUp(scope.row)">
              <el-icon><Edit /></el-icon>
              写跟进
            </el-button>
            <el-button size="small" @click="handleEditCustomer(scope.row)">
              <el-icon><EditPen /></el-icon>
              修改
            </el-button>
            <el-button size="small" type="primary" @click="handleTransferBooking(scope.row)">
              <el-icon><Ticket /></el-icon>
              转预订
            </el-button>
            <el-button size="small" type="success" @click="handleTransferCheckIn(scope.row)">
              <el-icon><House /></el-icon>
              转入住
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
    
    <!-- 新增/编辑客户对话框 -->
    <el-dialog
      v-model="customerDialogVisible"
      :title="customerDialogType === 'add' ? '新增客户' : '编辑客户'"
      width="600px"
    >
      <el-form
        :model="customerForm"
        :rules="customerRules"
        ref="customerFormRef"
        label-width="120px"
      >
        <el-form-item prop="name">
          <el-input v-model="customerForm.name" placeholder="请输入客户姓名" />
        </el-form-item>
        <el-form-item prop="phone">
          <el-input v-model="customerForm.phone" placeholder="请输入联系方式" />
        </el-form-item>
        <el-form-item prop="elderlyName">
          <el-input v-model="customerForm.elderlyName" placeholder="请输入长者姓名" />
        </el-form-item>
        <el-form-item prop="salesman">
          <el-select v-model="customerForm.salesman" placeholder="请选择销售员">
            <el-option label="张三" value="张三" />
            <el-option label="李四" value="李四" />
            <el-option label="王五" value="王五" />
          </el-select>
        </el-form-item>
        <el-form-item prop="consultationMethod">
          <el-select v-model="customerForm.consultationMethod" placeholder="请选择咨询方式">
            <el-option label="电话" value="电话" />
            <el-option label="线上" value="线上" />
            <el-option label="线下" value="线下" />
          </el-select>
        </el-form-item>
        <el-form-item prop="intention">
          <el-select v-model="customerForm.intention" placeholder="请选择咨询意向">
            <el-option label="高" value="high" />
            <el-option label="中" value="medium" />
            <el-option label="低" value="low" />
          </el-select>
        </el-form-item>
        <el-form-item prop="channel">
          <el-select v-model="customerForm.channel" placeholder="请选择媒介渠道">
            <el-option label="微信" value="微信" />
            <el-option label="百度" value="百度" />
            <el-option label="抖音" value="抖音" />
            <el-option label="朋友介绍" value="朋友介绍" />
          </el-select>
        </el-form-item>
        <el-form-item prop="consultationDate">
          <el-date-picker
            v-model="customerForm.consultationDate"
            type="date"
            placeholder="请选择咨询日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item prop="status">
          <el-select v-model="customerForm.status" placeholder="请选择状态">
            <el-option label="待处理" value="待处理" />
            <el-option label="跟进中" value="跟进中" />
            <el-option label="已转化" value="已转化" />
            <el-option label="已放弃" value="已放弃" />
          </el-select>
        </el-form-item>
        <el-form-item prop="notes">
          <el-input
            v-model="customerForm.notes"
            type="textarea"
            placeholder="请输入备注信息"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="customerDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitCustomer">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 写跟进对话框 -->
    <el-dialog
      v-model="followUpDialogVisible"
      title="写跟进"
      width="500px"
    >
      <el-form
        :model="followUpForm"
        :rules="followUpRules"
        ref="followUpFormRef"
        label-width="100px"
      >
        <el-form-item label="客户姓名">
          <span>{{ followUpForm.customerName }}</span>
        </el-form-item>
        <el-form-item label="跟进内容" prop="content">
          <el-input
            v-model="followUpForm.content"
            type="textarea"
            placeholder="请输入跟进内容"
            :rows="4"
          />
        </el-form-item>
        <el-form-item label="跟进日期">
          <el-date-picker
            v-model="followUpForm.followUpDate"
            type="datetime"
            placeholder="请选择跟进日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="下次跟进">
          <el-date-picker
            v-model="followUpForm.nextFollowUpDate"
            type="datetime"
            placeholder="请选择下次跟进日期"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="followUpDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitFollowUp">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Plus, Edit, EditPen, Ticket, House, Download } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  name: '',
  phone: '',
  elderlyName: '',
  salesman: '',
  consultationMethod: '',
  intention: '',
  channel: '',
  consultationDate: null,
  status: ''
})

// 客户数据
const customerData = ref([
  {
    id: 1,
    name: '张三',
    phone: '13800138000',
    elderlyName: '张爷爷',
    salesman: '张三',
    consultationMethod: '电话',
    intention: 'high',
    channel: '微信',
    consultationDate: '2024-01-01',
    status: '待处理'
  },
  {
    id: 2,
    name: '李四',
    phone: '13800138001',
    elderlyName: '李奶奶',
    salesman: '李四',
    consultationMethod: '线上',
    intention: 'medium',
    channel: '百度',
    consultationDate: '2024-01-02',
    status: '跟进中'
  },
  {
    id: 3,
    name: '王五',
    phone: '13800138002',
    elderlyName: '王爷爷',
    salesman: '王五',
    consultationMethod: '线下',
    intention: 'low',
    channel: '朋友介绍',
    consultationDate: '2024-01-03',
    status: '已转化'
  }
])

// 分页信息
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 3
})

// 新增/编辑客户
const customerDialogVisible = ref(false)
const customerDialogType = ref<'add' | 'edit'>('add')
const customerFormRef = ref()

const customerForm = reactive({
  id: '',
  name: '',
  phone: '',
  elderlyName: '',
  salesman: '',
  consultationMethod: '',
  intention: 'medium',
  channel: '',
  consultationDate: null,
  status: '待处理',
  notes: ''
})

const customerRules = {
  name: [
    { required: true, message: '请输入客户姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系方式', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
  ],
  elderlyName: [
    { required: true, message: '请输入长者姓名', trigger: 'blur' }
  ],
  salesman: [
    { required: true, message: '请选择销售员', trigger: 'blur' }
  ],
  consultationMethod: [
    { required: true, message: '请选择咨询方式', trigger: 'blur' }
  ],
  intention: [
    { required: true, message: '请选择咨询意向', trigger: 'blur' }
  ],
  channel: [
    { required: true, message: '请选择媒介渠道', trigger: 'blur' }
  ],
  consultationDate: [
    { required: true, message: '请选择咨询日期', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'blur' }
  ]
}

// 写跟进
const followUpDialogVisible = ref(false)
const followUpFormRef = ref()

const followUpForm = reactive({
  customerId: '',
  customerName: '',
  content: '',
  followUpDate: new Date(),
  nextFollowUpDate: null
})

const followUpRules = {
  content: [
    { required: true, message: '请输入跟进内容', trigger: 'blur' }
  ]
}

// 获取意向类型
const getIntentionType = (intention: string) => {
  switch (intention) {
    case 'high': return 'success'
    case 'medium': return 'warning'
    case 'low': return 'danger'
    default: return ''
  }
}

// 获取状态类型
const getStatusType = (status: string) => {
  switch (status) {
    case '待处理': return 'info'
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
  searchForm.name = ''
  searchForm.phone = ''
  searchForm.elderlyName = ''
  searchForm.salesman = ''
  searchForm.consultationMethod = ''
  searchForm.intention = ''
  searchForm.channel = ''
  searchForm.consultationDate = null
  searchForm.status = ''
}

// 新增客户
const handleAddCustomer = () => {
  customerDialogType.value = 'add'
  customerForm.id = ''
  customerForm.name = ''
  customerForm.phone = ''
  customerForm.elderlyName = ''
  customerForm.salesman = ''
  customerForm.consultationMethod = ''
  customerForm.intention = 'medium'
  customerForm.channel = ''
  customerForm.consultationDate = null
  customerForm.status = '待处理'
  customerForm.notes = ''
  customerDialogVisible.value = true
}

// 编辑客户
const handleEditCustomer = (customer: any) => {
  customerDialogType.value = 'edit'
  customerForm.id = customer.id
  customerForm.name = customer.name
  customerForm.phone = customer.phone
  customerForm.elderlyName = customer.elderlyName
  customerForm.salesman = customer.salesman
  customerForm.consultationMethod = customer.consultationMethod
  customerForm.intention = customer.intention
  customerForm.channel = customer.channel
  customerForm.consultationDate = customer.consultationDate
  customerForm.status = customer.status
  customerForm.notes = customer.notes || ''
  customerDialogVisible.value = true
}

// 写跟进
const handleWriteFollowUp = (customer: any) => {
  followUpForm.customerId = customer.id
  followUpForm.customerName = customer.name
  followUpForm.content = ''
  followUpForm.followUpDate = new Date()
  followUpForm.nextFollowUpDate = null
  followUpDialogVisible.value = true
}

// 转预订
const handleTransferBooking = (customer: any) => {
  ElMessage.info(`将客户 ${customer.name} 转为预订`)
}

// 转入住
const handleTransferCheckIn = (customer: any) => {
  ElMessage.info(`将客户 ${customer.name} 转为入住`)
}

// 导出数据
const handleExport = () => {
  ElMessage.success('数据导出成功')
}

// 提交客户表单
const handleSubmitCustomer = async () => {
  if (!customerFormRef.value) return
  
  try {
    await customerFormRef.value.validate()
    
    if (customerDialogType.value === 'add') {
      const newCustomer = {
        id: customerData.value.length + 1,
        ...customerForm
      }
      customerData.value.push(newCustomer)
      pagination.total = customerData.value.length
      ElMessage.success('新增成功')
    } else {
      const index = customerData.value.findIndex(item => item.id === customerForm.id)
      if (index !== -1) {
        customerData.value[index] = {
          ...customerData.value[index],
          ...customerForm
        }
        ElMessage.success('编辑成功')
      }
    }
    
    customerDialogVisible.value = false
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 提交跟进表单
const handleSubmitFollowUp = async () => {
  if (!followUpFormRef.value) return
  
  try {
    await followUpFormRef.value.validate()
    ElMessage.success('跟进记录保存成功')
    followUpDialogVisible.value = false
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 分页处理
const handleSizeChange = (size: number) => {
  pagination.pageSize = size
}

const handleCurrentChange = (current: number) => {
  pagination.currentPage = current
}

onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
.customer-management-container {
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

.customer-management-card {
  margin-bottom: 20px;
}

.search-section {
  margin-bottom: 20px;
}

.search-form {
  margin-bottom: 15px;
  flex-wrap: wrap;
}

.action-buttons {
  display: flex;
  gap: 10px;
  margin-top: 10px;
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

@media (max-width: 768px) {
  .search-form {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .action-buttons {
    flex-direction: column;
    width: 100%;
  }
  
  .action-buttons .el-button {
    width: 100%;
  }
}
</style>