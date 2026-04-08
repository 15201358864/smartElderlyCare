<template>
  <div class="payment-management-container">
    <div class="page-header">
      <h2>回款管理</h2>
    </div>
    
    <el-card class="payment-management-card">
      <!-- 搜索栏 -->
      <div class="search-section">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="客户名称">
            <el-input v-model="searchForm.customerName" placeholder="请输入客户名称" />
          </el-form-item>
          <el-form-item label="合同编号">
            <el-input v-model="searchForm.contractId" placeholder="请输入合同编号" />
          </el-form-item>
          <el-form-item label="回款日期">
            <el-date-picker
              v-model="searchForm.paymentDate"
              type="daterange"
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              style="width: 240px"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-form-item>
        </el-form>
        <div class="action-buttons">
          <el-button type="primary" @click="handleAddPayment">
            <el-icon><Plus /></el-icon>
            新增回款
          </el-button>
        </div>
      </div>
      
      <!-- 回款列表 -->
      <el-table :data="paymentData" style="width: 100%">
        <el-table-column prop="id" label="回款编号" width="150" />
        <el-table-column prop="customerName" label="客户名称" />
        <el-table-column prop="contractId" label="合同编号" />
        <el-table-column prop="contractName" label="合同名称" />
        <el-table-column prop="contractType" label="合同类型" />
        <el-table-column prop="contractAmount" label="合同金额" width="120">
          <template #default="scope">
            ¥{{ scope.row.contractAmount.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="paymentAmount" label="回款金额" width="120">
          <template #default="scope">
            ¥{{ scope.row.paymentAmount.toFixed(2) }}
          </template>
        </el-table-column>
        <el-table-column prop="paymentDate" label="回款日期" width="180" />
        <el-table-column prop="paymentMethod" label="回款方式" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="handleViewPayment(scope.row)">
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
    
    <!-- 新增/编辑回款对话框 -->
    <el-dialog
      v-model="paymentDialogVisible"
      :title="paymentDialogType === 'add' ? '新增回款' : '编辑回款'"
      width="700px"
    >
      <el-form
        :model="paymentForm"
        :rules="paymentRules"
        ref="paymentFormRef"
        label-width="120px"
      >
        <el-form-item prop="customerName">
          <el-input v-model="paymentForm.customerName" placeholder="请输入客户名称" />
        </el-form-item>
        <el-form-item prop="contractId">
          <el-input v-model="paymentForm.contractId" placeholder="请输入合同编号" />
        </el-form-item>
        <el-form-item prop="contractName">
          <el-input v-model="paymentForm.contractName" placeholder="请输入合同名称" />
        </el-form-item>
        <el-form-item prop="contractType">
          <el-select v-model="paymentForm.contractType" placeholder="请选择合同类型">
            <el-option label="养老服务合同" value="养老服务合同" />
            <el-option label="医疗服务合同" value="医疗服务合同" />
            <el-option label="护理服务合同" value="护理服务合同" />
          </el-select>
        </el-form-item>
        <el-form-item prop="contractAmount">
          <el-input v-model.number="paymentForm.contractAmount" type="number" placeholder="请输入合同金额" />
        </el-form-item>
        <el-form-item prop="paymentAmount">
          <el-input v-model.number="paymentForm.paymentAmount" type="number" placeholder="请输入回款金额" />
        </el-form-item>
        <el-form-item prop="paymentDate">
          <el-date-picker
            v-model="paymentForm.paymentDate"
            type="date"
            placeholder="请选择回款日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item prop="paymentMethod">
          <el-select v-model="paymentForm.paymentMethod" placeholder="请选择回款方式">
            <el-option label="银行转账" value="银行转账" />
            <el-option label="微信支付" value="微信支付" />
            <el-option label="支付宝" value="支付宝" />
            <el-option label="现金" value="现金" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="paymentDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitPayment">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 回款详情对话框 -->
    <el-dialog
      v-model="paymentDetailVisible"
      :title="selectedPayment ? `回款 ${selectedPayment.id} 详情` : '回款详情'"
      width="600px"
    >
      <div v-if="selectedPayment" class="payment-detail">
        <el-form label-width="150px">
          <el-form-item label="回款编号">
            <span>{{ selectedPayment.id }}</span>
          </el-form-item>
          <el-form-item label="客户名称">
            <span>{{ selectedPayment.customerName }}</span>
          </el-form-item>
          <el-form-item label="合同编号">
            <span>{{ selectedPayment.contractId }}</span>
          </el-form-item>
          <el-form-item label="合同名称">
            <span>{{ selectedPayment.contractName }}</span>
          </el-form-item>
          <el-form-item label="合同类型">
            <span>{{ selectedPayment.contractType }}</span>
          </el-form-item>
          <el-form-item label="合同金额">
            <span>¥{{ selectedPayment.contractAmount.toFixed(2) }}</span>
          </el-form-item>
          <el-form-item label="回款金额">
            <span>¥{{ selectedPayment.paymentAmount.toFixed(2) }}</span>
          </el-form-item>
          <el-form-item label="回款日期">
            <span>{{ selectedPayment.paymentDate }}</span>
          </el-form-item>
          <el-form-item label="回款方式">
            <span>{{ selectedPayment.paymentMethod }}</span>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="paymentDetailVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Plus, View, Search, Refresh } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  customerName: '',
  contractId: '',
  paymentDate: null as any
})

// 回款数据
const paymentData = ref([
  {
    id: 'HK20240101001',
    customerName: '张三',
    contractId: 'HT20240101001',
    contractName: '养老服务合同',
    contractType: '养老服务合同',
    contractAmount: 50000,
    paymentAmount: 20000,
    paymentDate: '2024-01-01',
    paymentMethod: '银行转账'
  },
  {
    id: 'HK20240102002',
    customerName: '李四',
    contractId: 'HT20240102002',
    contractName: '医疗服务合同',
    contractType: '医疗服务合同',
    contractAmount: 30000,
    paymentAmount: 30000,
    paymentDate: '2024-01-02',
    paymentMethod: '微信支付'
  },
  {
    id: 'HK20240103003',
    customerName: '王五',
    contractId: 'HT20240103003',
    contractName: '护理服务合同',
    contractType: '护理服务合同',
    contractAmount: 40000,
    paymentAmount: 10000,
    paymentDate: '2024-01-03',
    paymentMethod: '支付宝'
  }
])

// 分页信息
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 3
})

// 新增/编辑回款
const paymentDialogVisible = ref(false)
const paymentDialogType = ref<'add' | 'edit'>('add')
const paymentFormRef = ref()

const paymentForm = reactive({
  id: '',
  customerName: '',
  contractId: '',
  contractName: '',
  contractType: '',
  contractAmount: 0,
  paymentAmount: 0,
  paymentDate: null,
  paymentMethod: ''
})

const paymentRules = {
  customerName: [
    { required: true, message: '请输入客户名称', trigger: 'blur' }
  ],
  contractId: [
    { required: true, message: '请输入合同编号', trigger: 'blur' }
  ],
  contractName: [
    { required: true, message: '请输入合同名称', trigger: 'blur' }
  ],
  contractType: [
    { required: true, message: '请选择合同类型', trigger: 'blur' }
  ],
  contractAmount: [
    { required: true, message: '请输入合同金额', trigger: 'blur' }
  ],
  paymentAmount: [
    { required: true, message: '请输入回款金额', trigger: 'blur' }
  ],
  paymentDate: [
    { required: true, message: '请选择回款日期', trigger: 'blur' }
  ],
  paymentMethod: [
    { required: true, message: '请选择回款方式', trigger: 'blur' }
  ]
}

// 回款详情
const paymentDetailVisible = ref(false)
const selectedPayment = ref<any>(null)

// 搜索
const handleSearch = () => {
  console.log('搜索回款:', searchForm)
}

// 重置搜索
const resetSearch = () => {
  searchForm.customerName = ''
  searchForm.contractId = ''
  searchForm.paymentDate = null
}

// 新增回款
const handleAddPayment = () => {
  paymentDialogType.value = 'add'
  paymentForm.id = ''
  paymentForm.customerName = ''
  paymentForm.contractId = ''
  paymentForm.contractName = ''
  paymentForm.contractType = ''
  paymentForm.contractAmount = 0
  paymentForm.paymentAmount = 0
  paymentForm.paymentDate = null
  paymentForm.paymentMethod = ''
  paymentDialogVisible.value = true
}

// 查看回款
const handleViewPayment = (payment: any) => {
  selectedPayment.value = payment
  paymentDetailVisible.value = true
}

// 提交回款表单
const handleSubmitPayment = async () => {
  if (!paymentFormRef.value) return
  
  try {
    await paymentFormRef.value.validate()
    
    if (paymentDialogType.value === 'add') {
      const newPayment = {
        id: `HK${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(paymentData.value.length + 1).padStart(3, '0')}`,
        ...paymentForm
      }
      paymentData.value.push(newPayment)
      pagination.total = paymentData.value.length
      ElMessage.success('新增成功')
    }
    
    paymentDialogVisible.value = false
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
</script>

<style scoped>
.payment-management-container {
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

.payment-management-card {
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

.payment-detail {
  padding: 10px 0;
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