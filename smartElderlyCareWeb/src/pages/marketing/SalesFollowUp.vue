<template>
  <div class="sales-follow-up-container">
    <div class="page-header">
      <h2>销售跟进管理</h2>
    </div>
    
    <el-card class="sales-follow-up-card">
      <el-tabs v-model="activeTab">
        <!-- 咨询管理 -->
        <el-tab-pane label="咨询管理" name="consultation">
          <div class="tab-content">
            <div class="search-section">
              <el-form :inline="true" :model="consultationSearch" class="search-form">
                <el-form-item label="姓名">
                  <el-input v-model="consultationSearch.name" placeholder="请输入姓名" />
                </el-form-item>
                <el-form-item label="电话">
                  <el-input v-model="consultationSearch.phone" placeholder="请输入电话" />
                </el-form-item>
                <el-form-item label="意向">
                  <el-select v-model="consultationSearch.intention" placeholder="请选择意向">
                    <el-option label="高" value="high" />
                    <el-option label="中" value="medium" />
                    <el-option label="低" value="low" />
                  </el-select>
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleConsultationSearch">搜索</el-button>
                  <el-button @click="resetConsultationSearch">重置</el-button>
                </el-form-item>
              </el-form>
              <el-button type="primary" @click="handleAddConsultation">
                <el-icon><Plus /></el-icon>
                新增咨询
              </el-button>
            </div>
            
            <el-table :data="consultationData" style="width: 100%">
              <el-table-column prop="id" label="ID" width="80" />
              <el-table-column prop="name" label="咨询人姓名" />
              <el-table-column prop="phone" label="电话" />
              <el-table-column prop="elderlyName" label="长者姓名" />
              <el-table-column prop="intention" label="意向" width="100">
                <template #default="scope">
                  <el-tag :type="getIntentionType(scope.row.intention)">
                    {{ scope.row.intention === 'high' ? '高' : scope.row.intention === 'medium' ? '中' : '低' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="status" label="状态" width="120">
                <template #default="scope">
                  <el-tag :type="getStatusType(scope.row.status)">
                    {{ scope.row.status }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="createTime" label="咨询时间" width="180" />
              <el-table-column label="操作" width="200" fixed="right">
                <template #default="scope">
                  <el-button size="small" @click="handleEditConsultation(scope.row)">
                    <el-icon><Edit /></el-icon>
                    编辑
                  </el-button>
                  <el-button size="small" type="danger" @click="handleDeleteConsultation(scope.row.id)">
                    <el-icon><Delete /></el-icon>
                    删除
                  </el-button>
                  <el-button size="small" type="primary" @click="handleStatusChange(scope.row)">
                    <el-icon><Refresh /></el-icon>
                    状态
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
            
            <div class="pagination">
              <el-pagination
                v-model:current-page="consultationPagination.currentPage"
                v-model:page-size="consultationPagination.pageSize"
                :page-sizes="[10, 20, 50, 100]"
                layout="total, sizes, prev, pager, next, jumper"
                :total="consultationPagination.total"
                @size-change="handleConsultationSizeChange"
                @current-change="handleConsultationCurrentChange"
              />
            </div>
          </div>
        </el-tab-pane>
        
        <!-- 预订管理 -->
        <el-tab-pane label="预订管理" name="booking">
          <div class="tab-content">
            <div class="search-section">
              <el-form :inline="true" :model="bookingSearch" class="search-form">
                <el-form-item label="客户姓名">
                  <el-input v-model="bookingSearch.name" placeholder="请输入客户姓名" />
                </el-form-item>
                <el-form-item label="房间号">
                  <el-input v-model="bookingSearch.room" placeholder="请输入房间号" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleBookingSearch">搜索</el-button>
                  <el-button @click="resetBookingSearch">重置</el-button>
                </el-form-item>
              </el-form>
              <el-button type="primary" @click="handleAddBooking">
                <el-icon><Plus /></el-icon>
                新增预订
              </el-button>
            </div>
            
            <el-table :data="bookingData" style="width: 100%">
              <el-table-column prop="id" label="ID" width="80" />
              <el-table-column prop="name" label="客户姓名" />
              <el-table-column prop="phone" label="电话" />
              <el-table-column prop="room" label="房间号" />
              <el-table-column prop="amount" label="预订金额" />
              <el-table-column prop="status" label="状态" width="120">
                <template #default="scope">
                  <el-tag :type="getStatusType(scope.row.status)">
                    {{ scope.row.status }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="createTime" label="预订时间" width="180" />
              <el-table-column label="操作" width="180" fixed="right">
                <template #default="scope">
                  <el-button size="small" @click="handleEditBooking(scope.row)">
                    <el-icon><Edit /></el-icon>
                    编辑
                  </el-button>
                  <el-button size="small" type="danger" @click="handleRefund(scope.row.id)">
                    <el-icon><RefreshLeft /></el-icon>
                    退款
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
            
            <div class="pagination">
              <el-pagination
                v-model:current-page="bookingPagination.currentPage"
                v-model:page-size="bookingPagination.pageSize"
                :page-sizes="[10, 20, 50, 100]"
                layout="total, sizes, prev, pager, next, jumper"
                :total="bookingPagination.total"
                @size-change="handleBookingSizeChange"
                @current-change="handleBookingCurrentChange"
              />
            </div>
          </div>
        </el-tab-pane>
        
        <!-- 意向客户 -->
        <el-tab-pane label="意向客户" name="intention">
          <div class="tab-content">
            <div class="search-section">
              <el-form :inline="true" :model="intentionSearch" class="search-form">
                <el-form-item label="客户姓名">
                  <el-input v-model="intentionSearch.name" placeholder="请输入客户姓名" />
                </el-form-item>
                <el-form-item label="标签">
                  <el-select v-model="intentionSearch.tag" placeholder="请选择标签">
                    <el-option label="高意向" value="high" />
                    <el-option label="中意向" value="medium" />
                    <el-option label="低意向" value="low" />
                  </el-select>
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleIntentionSearch">搜索</el-button>
                  <el-button @click="resetIntentionSearch">重置</el-button>
                </el-form-item>
              </el-form>
              <el-button type="primary" @click="handleAddIntention">
                <el-icon><Plus /></el-icon>
                新增意向客户
              </el-button>
            </div>
            
            <el-table :data="intentionData" style="width: 100%">
              <el-table-column prop="id" label="ID" width="80" />
              <el-table-column prop="name" label="客户姓名" />
              <el-table-column prop="phone" label="电话" />
              <el-table-column prop="tags" label="标签">
                <template #default="scope">
                  <el-tag v-for="tag in scope.row.tags" :key="tag" class="tag-item">
                    {{ tag }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="nextVisit" label="下次回访" width="180" />
              <el-table-column prop="status" label="状态" width="120">
                <template #default="scope">
                  <el-tag :type="getStatusType(scope.row.status)">
                    {{ scope.row.status }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="250" fixed="right">
                <template #default="scope">
                  <el-button size="small" @click="handleEditIntention(scope.row)">
                    <el-icon><Edit /></el-icon>
                    编辑
                  </el-button>
                  <el-button size="small" type="primary" @click="handleAddVisitPlan(scope.row)">
                    <el-icon><Calendar /></el-icon>
                    回访计划
                  </el-button>
                  <el-button size="small" type="danger" @click="handleAbandonCustomer(scope.row.id)">
                    <el-icon><Close /></el-icon>
                    放弃
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
            
            <div class="pagination">
              <el-pagination
                v-model:current-page="intentionPagination.currentPage"
                v-model:page-size="intentionPagination.pageSize"
                :page-sizes="[10, 20, 50, 100]"
                layout="total, sizes, prev, pager, next, jumper"
                :total="intentionPagination.total"
                @size-change="handleIntentionSizeChange"
                @current-change="handleIntentionCurrentChange"
              />
            </div>
          </div>
        </el-tab-pane>
        
        <!-- 失效用户 -->
        <el-tab-pane label="失效用户" name="invalid">
          <div class="tab-content">
            <div class="search-section">
              <el-form :inline="true" :model="invalidSearch" class="search-form">
                <el-form-item label="客户姓名">
                  <el-input v-model="invalidSearch.name" placeholder="请输入客户姓名" />
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleInvalidSearch">搜索</el-button>
                  <el-button @click="resetInvalidSearch">重置</el-button>
                </el-form-item>
              </el-form>
            </div>
            
            <el-table :data="invalidData" style="width: 100%">
              <el-table-column prop="id" label="ID" width="80" />
              <el-table-column prop="name" label="客户姓名" />
              <el-table-column prop="phone" label="电话" />
              <el-table-column prop="reason" label="失效原因" />
              <el-table-column prop="invalidTime" label="失效时间" width="180" />
              <el-table-column label="操作" width="120" fixed="right">
                <template #default="scope">
                  <el-button size="small" type="primary" @click="handleRecoverCustomer(scope.row.id)">
                    <el-icon><Refresh /></el-icon>
                    恢复
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
            
            <div class="pagination">
              <el-pagination
                v-model:current-page="invalidPagination.currentPage"
                v-model:page-size="invalidPagination.pageSize"
                :page-sizes="[10, 20, 50, 100]"
                layout="total, sizes, prev, pager, next, jumper"
                :total="invalidPagination.total"
                @size-change="handleInvalidSizeChange"
                @current-change="handleInvalidCurrentChange"
              />
            </div>
          </div>
        </el-tab-pane>
        
        <!-- 待回访提醒 -->
        <el-tab-pane label="待回访提醒" name="reminder">
          <div class="tab-content">
            <el-table :data="reminderData" style="width: 100%">
              <el-table-column prop="id" label="ID" width="80" />
              <el-table-column prop="customerName" label="客户姓名" />
              <el-table-column prop="phone" label="电话" />
              <el-table-column prop="visitTime" label="计划回访时间" width="180" />
              <el-table-column prop="status" label="状态" width="120">
                <template #default="scope">
                  <el-tag :type="scope.row.status === 'pending' ? 'warning' : 'success'">
                    {{ scope.row.status === 'pending' ? '待回访' : '已完成' }}
                  </el-tag>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="180" fixed="right">
                <template #default="scope">
                  <el-button size="small" type="primary" @click="handleExecuteVisit(scope.row)">
                    <el-icon><Check /></el-icon>
                    执行回访
                  </el-button>
                </template>
              </el-table-column>
            </el-table>
            
            <div class="pagination">
              <el-pagination
                v-model:current-page="reminderPagination.currentPage"
                v-model:page-size="reminderPagination.pageSize"
                :page-sizes="[10, 20, 50, 100]"
                layout="total, sizes, prev, pager, next, jumper"
                :total="reminderPagination.total"
                @size-change="handleReminderSizeChange"
                @current-change="handleReminderCurrentChange"
              />
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
    
    <!-- 新增/编辑咨询对话框 -->
    <el-dialog
      v-model="consultationDialogVisible"
      :title="consultationDialogType === 'add' ? '新增咨询' : '编辑咨询'"
      width="600px"
    >
      <el-form
        :model="consultationForm"
        :rules="consultationRules"
        ref="consultationFormRef"
        label-width="120px"
      >
        <el-form-item prop="name">
          <el-input v-model="consultationForm.name" placeholder="请输入咨询人姓名" />
        </el-form-item>
        <el-form-item prop="phone">
          <el-input v-model="consultationForm.phone" placeholder="请输入电话" />
        </el-form-item>
        <el-form-item prop="elderlyName">
          <el-input v-model="consultationForm.elderlyName" placeholder="请输入长者姓名" />
        </el-form-item>
        <el-form-item prop="intention">
          <el-select v-model="consultationForm.intention" placeholder="请选择意向">
            <el-option label="高" value="high" />
            <el-option label="中" value="medium" />
            <el-option label="低" value="low" />
          </el-select>
        </el-form-item>
        <el-form-item prop="status">
          <el-select v-model="consultationForm.status" placeholder="请选择状态">
            <el-option label="待处理" value="待处理" />
            <el-option label="跟进中" value="跟进中" />
            <el-option label="已转化" value="已转化" />
            <el-option label="已放弃" value="已放弃" />
          </el-select>
        </el-form-item>
        <el-form-item prop="notes">
          <el-input
            v-model="consultationForm.notes"
            type="textarea"
            placeholder="请输入备注信息"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="consultationDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitConsultation">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 状态变更对话框 -->
    <el-dialog
      v-model="statusDialogVisible"
      title="状态变更"
      width="400px"
    >
      <el-form :model="statusForm" label-width="100px">
        <el-form-item label="当前状态">
          <el-tag :type="getStatusType(statusForm.currentStatus)">{{ statusForm.currentStatus }}</el-tag>
        </el-form-item>
        <el-form-item label="目标状态">
          <el-select v-model="statusForm.targetStatus" placeholder="请选择目标状态">
            <el-option label="待处理" value="待处理" />
            <el-option label="跟进中" value="跟进中" />
            <el-option label="已转化" value="已转化" />
            <el-option label="已放弃" value="已放弃" />
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input
            v-model="statusForm.notes"
            type="textarea"
            placeholder="请输入备注信息"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="statusDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitStatus">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Plus, Edit, Delete, Refresh, RefreshLeft, Calendar, Close, Check } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 激活的标签
const activeTab = ref('consultation')

// 咨询管理
const consultationSearch = reactive({
  name: '',
  phone: '',
  intention: ''
})

const consultationData = ref([
  {
    id: 1,
    name: '张三',
    phone: '13800138000',
    elderlyName: '张爷爷',
    intention: 'high',
    status: '待处理',
    createTime: '2024-01-01 10:00:00'
  },
  {
    id: 2,
    name: '李四',
    phone: '13800138001',
    elderlyName: '李奶奶',
    intention: 'medium',
    status: '跟进中',
    createTime: '2024-01-02 11:00:00'
  }
])

const consultationPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 2
})

const consultationDialogVisible = ref(false)
const consultationDialogType = ref<'add' | 'edit'>('add')
const consultationFormRef = ref()

const consultationForm = reactive({
  id: '',
  name: '',
  phone: '',
  elderlyName: '',
  intention: 'medium',
  status: '待处理',
  notes: ''
})

const consultationRules = {
  name: [
    { required: true, message: '请输入咨询人姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号格式', trigger: 'blur' }
  ],
  elderlyName: [
    { required: true, message: '请输入长者姓名', trigger: 'blur' }
  ]
}

// 预订管理
const bookingSearch = reactive({
  name: '',
  room: ''
})

const bookingData = ref([
  {
    id: 1,
    name: '张三',
    phone: '13800138000',
    room: '101',
    amount: '5000',
    status: '已预订',
    createTime: '2024-01-01 10:00:00'
  }
])

const bookingPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 1
})

// 意向客户
const intentionSearch = reactive({
  name: '',
  tag: ''
})

const intentionData = ref([
  {
    id: 1,
    name: '张三',
    phone: '13800138000',
    tags: ['高意向', '重点客户'],
    nextVisit: '2024-01-10 14:00:00',
    status: '跟进中'
  }
])

const intentionPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 1
})

// 失效用户
const invalidSearch = reactive({
  name: ''
})

const invalidData = ref([
  {
    id: 1,
    name: '王五',
    phone: '13800138002',
    reason: '客户放弃',
    invalidTime: '2024-01-05 10:00:00'
  }
])

const invalidPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 1
})

// 待回访提醒
const reminderData = ref([
  {
    id: 1,
    customerName: '张三',
    phone: '13800138000',
    visitTime: '2024-01-10 14:00:00',
    status: 'pending'
  }
])

const reminderPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 1
})

// 状态变更
const statusDialogVisible = ref(false)
const statusForm = reactive({
  currentStatus: '',
  targetStatus: '',
  notes: ''
})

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
    case '已预订': return 'success'
    case '已放弃': return 'danger'
    default: return ''
  }
}

// 咨询管理操作
const handleConsultationSearch = () => {
  console.log('搜索咨询:', consultationSearch)
}

const resetConsultationSearch = () => {
  consultationSearch.name = ''
  consultationSearch.phone = ''
  consultationSearch.intention = ''
}

const handleAddConsultation = () => {
  consultationDialogType.value = 'add'
  consultationForm.id = ''
  consultationForm.name = ''
  consultationForm.phone = ''
  consultationForm.elderlyName = ''
  consultationForm.intention = 'medium'
  consultationForm.status = '待处理'
  consultationForm.notes = ''
  consultationDialogVisible.value = true
}

const handleEditConsultation = (consultation: any) => {
  consultationDialogType.value = 'edit'
  consultationForm.id = consultation.id
  consultationForm.name = consultation.name
  consultationForm.phone = consultation.phone
  consultationForm.elderlyName = consultation.elderlyName
  consultationForm.intention = consultation.intention
  consultationForm.status = consultation.status
  consultationForm.notes = consultation.notes || ''
  consultationDialogVisible.value = true
}

const handleDeleteConsultation = (id: number) => {
  ElMessageBox.confirm('确定要删除该咨询记录吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    consultationData.value = consultationData.value.filter(item => item.id !== id)
    consultationPagination.total = consultationData.value.length
    ElMessage.success('删除成功')
  }).catch(() => {
    // 取消删除
  })
}

const handleStatusChange = (consultation: any) => {
  statusForm.currentStatus = consultation.status
  statusForm.targetStatus = ''
  statusForm.notes = ''
  statusDialogVisible.value = true
}

const handleSubmitConsultation = async () => {
  if (!consultationFormRef.value) return
  
  try {
    await consultationFormRef.value.validate()
    
    if (consultationDialogType.value === 'add') {
      const newConsultation = {
        id: consultationData.value.length + 1,
        ...consultationForm,
        createTime: new Date().toLocaleString('zh-CN')
      }
      consultationData.value.push(newConsultation)
      consultationPagination.total = consultationData.value.length
      ElMessage.success('新增成功')
    } else {
      const index = consultationData.value.findIndex(item => item.id === consultationForm.id)
      if (index !== -1) {
        consultationData.value[index] = {
          ...consultationData.value[index],
          ...consultationForm
        }
        ElMessage.success('编辑成功')
      }
    }
    
    consultationDialogVisible.value = false
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

const handleSubmitStatus = () => {
  ElMessage.success('状态变更成功')
  statusDialogVisible.value = false
}

// 预订管理操作
const handleBookingSearch = () => {
  console.log('搜索预订:', bookingSearch)
}

const resetBookingSearch = () => {
  bookingSearch.name = ''
  bookingSearch.room = ''
}

const handleAddBooking = () => {
  ElMessage.info('新增预订功能开发中')
}

const handleEditBooking = (booking: any) => {
  ElMessage.info('编辑预订功能开发中')
}

const handleRefund = (id: number) => {
  ElMessageBox.confirm('确定要退款吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    ElMessage.success('退款成功')
  }).catch(() => {
    // 取消退款
  })
}

// 意向客户操作
const handleIntentionSearch = () => {
  console.log('搜索意向客户:', intentionSearch)
}

const resetIntentionSearch = () => {
  intentionSearch.name = ''
  intentionSearch.tag = ''
}

const handleAddIntention = () => {
  ElMessage.info('新增意向客户功能开发中')
}

const handleEditIntention = (intention: any) => {
  ElMessage.info('编辑意向客户功能开发中')
}

const handleAddVisitPlan = (intention: any) => {
  ElMessage.info('添加回访计划功能开发中')
}

const handleAbandonCustomer = (id: number) => {
  ElMessageBox.confirm('确定要放弃该客户吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    intentionData.value = intentionData.value.filter(item => item.id !== id)
    intentionPagination.total = intentionData.value.length
    ElMessage.success('客户已放弃')
  }).catch(() => {
    // 取消放弃
  })
}

// 失效用户操作
const handleInvalidSearch = () => {
  console.log('搜索失效用户:', invalidSearch)
}

const resetInvalidSearch = () => {
  invalidSearch.name = ''
}

const handleRecoverCustomer = (id: number) => {
  ElMessageBox.confirm('确定要恢复该客户吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    invalidData.value = invalidData.value.filter(item => item.id !== id)
    invalidPagination.total = invalidData.value.length
    ElMessage.success('客户已恢复')
  }).catch(() => {
    // 取消恢复
  })
}

// 待回访提醒操作
const handleExecuteVisit = (reminder: any) => {
  ElMessageBox.confirm('确定要执行回访吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    reminder.status = 'completed'
    ElMessage.success('回访已完成')
  }).catch(() => {
    // 取消执行
  })
}

// 分页处理
const handleConsultationSizeChange = (size: number) => {
  consultationPagination.pageSize = size
}

const handleConsultationCurrentChange = (current: number) => {
  consultationPagination.currentPage = current
}

const handleBookingSizeChange = (size: number) => {
  bookingPagination.pageSize = size
}

const handleBookingCurrentChange = (current: number) => {
  bookingPagination.currentPage = current
}

const handleIntentionSizeChange = (size: number) => {
  intentionPagination.pageSize = size
}

const handleIntentionCurrentChange = (current: number) => {
  intentionPagination.currentPage = current
}

const handleInvalidSizeChange = (size: number) => {
  invalidPagination.pageSize = size
}

const handleInvalidCurrentChange = (current: number) => {
  invalidPagination.currentPage = current
}

const handleReminderSizeChange = (size: number) => {
  reminderPagination.pageSize = size
}

const handleReminderCurrentChange = (current: number) => {
  reminderPagination.currentPage = current
}

onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
.sales-follow-up-container {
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

.sales-follow-up-card {
  margin-bottom: 20px;
}

.tab-content {
  padding: 20px 0;
}

.search-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.search-form {
  flex: 1;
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

.tag-item {
  margin-right: 8px;
}
</style>