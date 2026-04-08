<template>
  <div class="contract-management-container">
    <div class="page-header">
      <h2>合同管理</h2>
    </div>
    
    <el-card class="contract-management-card">
      <!-- 搜索栏 -->
      <div class="search-section">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="客户姓名">
            <el-input v-model="searchForm.customerName" placeholder="请输入客户姓名" />
          </el-form-item>
          <el-form-item label="房号">
            <el-input v-model="searchForm.roomNumber" placeholder="请输入房号" />
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="searchForm.status" placeholder="请选择状态">
              <el-option label="全部" value="" />
              <el-option label="待审批" value="待审批" />
              <el-option label="已审批" value="已审批" />
              <el-option label="已签约" value="已签约" />
              <el-option label="已终止" value="已终止" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-form-item>
        </el-form>
        <div class="action-buttons">
          <el-button type="primary" @click="handleAddContract">
            <el-icon><Plus /></el-icon>
            新增合同
          </el-button>
          <el-button @click="handleBatchExport">
            <el-icon><Download /></el-icon>
            批量导出
          </el-button>
          <el-button @click="handleDownloadTemplate">
            <el-icon><Document /></el-icon>
            下载模板
          </el-button>
        </div>
      </div>
      
      <!-- 合同列表 -->
      <el-table :data="contractData" style="width: 100%">
        <el-table-column prop="id" label="合同编号" width="120" />
        <el-table-column prop="customerName" label="客户姓名" />
        <el-table-column prop="elderlyName" label="长者姓名" />
        <el-table-column prop="building" label="所属楼栋" />
        <el-table-column prop="room" label="房间" />
        <el-table-column prop="bed" label="床位" />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="scope">
            <el-tag :type="getStatusType(scope.row.status)">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="signDate" label="签约日期" width="180" />
        <el-table-column prop="expireDate" label="到期日期" width="180" />
        <el-table-column label="操作" width="300" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="handleViewContract(scope.row)">
              <el-icon><View /></el-icon>
              查看
            </el-button>
            <el-button size="small" @click="handleEditContract(scope.row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" type="primary" @click="handleApproveContract(scope.row)" v-if="scope.row.status === '待审批'">
              <el-icon><Check /></el-icon>
              审批
            </el-button>
            <el-button size="small" type="danger" @click="handleDeleteContract(scope.row.id)">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
            <el-button size="small" @click="handleExportContract(scope.row)">
              <el-icon><Download /></el-icon>
              导出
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
    
    <!-- 新增/编辑合同对话框 -->
    <el-dialog
      v-model="contractDialogVisible"
      :title="contractDialogType === 'add' ? '新增合同' : '编辑合同'"
      width="700px"
    >
      <el-form
        :model="contractForm"
        :rules="contractRules"
        ref="contractFormRef"
        label-width="120px"
      >
        <el-form-item prop="customerName">
          <el-input v-model="contractForm.customerName" placeholder="请输入客户姓名" />
        </el-form-item>
        <el-form-item prop="elderlyName">
          <el-input v-model="contractForm.elderlyName" placeholder="请输入长者姓名" />
        </el-form-item>
        <el-form-item prop="building">
          <el-select v-model="contractForm.building" placeholder="请选择楼栋">
            <el-option label="A栋" value="A栋" />
            <el-option label="B栋" value="B栋" />
            <el-option label="C栋" value="C栋" />
          </el-select>
        </el-form-item>
        <el-form-item prop="room">
          <el-input v-model="contractForm.room" placeholder="请输入房间号" />
        </el-form-item>
        <el-form-item prop="bed">
          <el-input v-model="contractForm.bed" placeholder="请输入床位号" />
        </el-form-item>
        <el-form-item prop="elderlyBirthday">
          <el-date-picker
            v-model="contractForm.elderlyBirthday"
            type="date"
            placeholder="请选择出生日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item prop="elderlyIdCard">
          <el-input v-model="contractForm.elderlyIdCard" placeholder="请输入身份证号" />
        </el-form-item>
        <el-form-item prop="contractCount">
          <el-input v-model="contractForm.contractCount" type="number" placeholder="请输入合同数量" />
        </el-form-item>
        <el-form-item prop="signDate">
          <el-date-picker
            v-model="contractForm.signDate"
            type="date"
            placeholder="请选择签约日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item prop="expireDate">
          <el-date-picker
            v-model="contractForm.expireDate"
            type="date"
            placeholder="请选择到期日期"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item prop="status">
          <el-select v-model="contractForm.status" placeholder="请选择状态">
            <el-option label="待审批" value="待审批" />
            <el-option label="已审批" value="已审批" />
            <el-option label="已签约" value="已签约" />
            <el-option label="已终止" value="已终止" />
          </el-select>
        </el-form-item>
        <el-form-item prop="file">
          <el-upload
            class="upload-demo"
            action="#"
            :on-change="handleFileUpload"
            :auto-upload="false"
            :show-file-list="true"
          >
            <el-button type="primary">
              <el-icon><Upload /></el-icon>
              上传合同
            </el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="contractDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitContract">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 合同详情对话框 -->
    <el-dialog
      v-model="contractDetailVisible"
      :title="selectedContract ? `合同 ${selectedContract.id} 详情` : '合同详情'"
      width="800px"
    >
      <div v-if="selectedContract" class="contract-detail">
        <el-form label-width="150px">
          <el-form-item label="合同编号">
            <span>{{ selectedContract.id }}</span>
          </el-form-item>
          <el-form-item label="客户姓名">
            <span>{{ selectedContract.customerName }}</span>
          </el-form-item>
          <el-form-item label="长者姓名">
            <span>{{ selectedContract.elderlyName }}</span>
          </el-form-item>
          <el-form-item label="所属楼栋">
            <span>{{ selectedContract.building }}</span>
          </el-form-item>
          <el-form-item label="房间">
            <span>{{ selectedContract.room }}</span>
          </el-form-item>
          <el-form-item label="床位">
            <span>{{ selectedContract.bed }}</span>
          </el-form-item>
          <el-form-item label="出生日期">
            <span>{{ selectedContract.elderlyBirthday }}</span>
          </el-form-item>
          <el-form-item label="身份证号">
            <span>{{ selectedContract.elderlyIdCard }}</span>
          </el-form-item>
          <el-form-item label="合同数量">
            <span>{{ selectedContract.contractCount }}</span>
          </el-form-item>
          <el-form-item label="签约日期">
            <span>{{ selectedContract.signDate }}</span>
          </el-form-item>
          <el-form-item label="到期日期">
            <span>{{ selectedContract.expireDate }}</span>
          </el-form-item>
          <el-form-item label="状态">
            <el-tag :type="getStatusType(selectedContract.status)">{{ selectedContract.status }}</el-tag>
          </el-form-item>
          <el-form-item label="合同文件">
            <el-button v-if="selectedContract.file" type="primary" @click="handleViewFile">
              <el-icon><View /></el-icon>
              查看合同文件
            </el-button>
            <span v-else>无合同文件</span>
          </el-form-item>
        </el-form>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="contractDetailVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Plus, Edit, Delete, View, Check, Download, Document, Upload } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  customerName: '',
  roomNumber: '',
  status: ''
})

// 合同数据
const contractData = ref([
  {
    id: 'HT20240101001',
    customerName: '张三',
    elderlyName: '张爷爷',
    building: 'A栋',
    room: '101',
    bed: '1',
    elderlyBirthday: '1940-01-01',
    elderlyIdCard: '110101194001011234',
    contractCount: 1,
    status: '已签约',
    signDate: '2024-01-01',
    expireDate: '2025-01-01',
    file: 'contract1.pdf'
  },
  {
    id: 'HT20240102002',
    customerName: '李四',
    elderlyName: '李奶奶',
    building: 'B栋',
    room: '202',
    bed: '2',
    elderlyBirthday: '1945-02-02',
    elderlyIdCard: '110101194502025678',
    contractCount: 1,
    status: '待审批',
    signDate: '2024-01-02',
    expireDate: '2025-01-02',
    file: 'contract2.pdf'
  }
])

// 分页信息
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 2
})

// 新增/编辑合同
const contractDialogVisible = ref(false)
const contractDialogType = ref<'add' | 'edit'>('add')
const contractFormRef = ref()

const contractForm = reactive({
  id: '',
  customerName: '',
  elderlyName: '',
  building: '',
  room: '',
  bed: '',
  elderlyBirthday: null,
  elderlyIdCard: '',
  contractCount: 1,
  status: '待审批',
  signDate: null,
  expireDate: null,
  file: ''
})

const contractRules = {
  customerName: [
    { required: true, message: '请输入客户姓名', trigger: 'blur' }
  ],
  elderlyName: [
    { required: true, message: '请输入长者姓名', trigger: 'blur' }
  ],
  building: [
    { required: true, message: '请选择楼栋', trigger: 'blur' }
  ],
  room: [
    { required: true, message: '请输入房间号', trigger: 'blur' }
  ],
  bed: [
    { required: true, message: '请输入床位号', trigger: 'blur' }
  ],
  elderlyBirthday: [
    { required: true, message: '请选择出生日期', trigger: 'blur' }
  ],
  elderlyIdCard: [
    { required: true, message: '请输入身份证号', trigger: 'blur' }
  ],
  contractCount: [
    { required: true, message: '请输入合同数量', trigger: 'blur' }
  ],
  signDate: [
    { required: true, message: '请选择签约日期', trigger: 'blur' }
  ],
  expireDate: [
    { required: true, message: '请选择到期日期', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'blur' }
  ]
}

// 合同详情
const contractDetailVisible = ref(false)
const selectedContract = ref<any>(null)

// 获取状态类型
const getStatusType = (status: string) => {
  switch (status) {
    case '待审批': return 'warning'
    case '已审批': return 'info'
    case '已签约': return 'success'
    case '已终止': return 'danger'
    default: return ''
  }
}

// 搜索
const handleSearch = () => {
  console.log('搜索合同:', searchForm)
}

// 重置搜索
const resetSearch = () => {
  searchForm.customerName = ''
  searchForm.roomNumber = ''
  searchForm.status = ''
}

// 新增合同
const handleAddContract = () => {
  contractDialogType.value = 'add'
  contractForm.id = ''
  contractForm.customerName = ''
  contractForm.elderlyName = ''
  contractForm.building = ''
  contractForm.room = ''
  contractForm.bed = ''
  contractForm.elderlyBirthday = null
  contractForm.elderlyIdCard = ''
  contractForm.contractCount = 1
  contractForm.status = '待审批'
  contractForm.signDate = null
  contractForm.expireDate = null
  contractForm.file = ''
  contractDialogVisible.value = true
}

// 编辑合同
const handleEditContract = (contract: any) => {
  contractDialogType.value = 'edit'
  contractForm.id = contract.id
  contractForm.customerName = contract.customerName
  contractForm.elderlyName = contract.elderlyName
  contractForm.building = contract.building
  contractForm.room = contract.room
  contractForm.bed = contract.bed
  contractForm.elderlyBirthday = contract.elderlyBirthday
  contractForm.elderlyIdCard = contract.elderlyIdCard
  contractForm.contractCount = contract.contractCount
  contractForm.status = contract.status
  contractForm.signDate = contract.signDate
  contractForm.expireDate = contract.expireDate
  contractForm.file = contract.file
  contractDialogVisible.value = true
}

// 查看合同
const handleViewContract = (contract: any) => {
  selectedContract.value = contract
  contractDetailVisible.value = true
}

// 审批合同
const handleApproveContract = (contract: any) => {
  ElMessageBox.confirm('确定要审批该合同吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    contract.status = '已审批'
    ElMessage.success('合同审批成功')
  }).catch(() => {
    // 取消审批
  })
}

// 删除合同
const handleDeleteContract = (id: string) => {
  ElMessageBox.confirm('确定要删除该合同吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    contractData.value = contractData.value.filter(item => item.id !== id)
    pagination.total = contractData.value.length
    ElMessage.success('删除成功')
  }).catch(() => {
    // 取消删除
  })
}

// 导出合同
const handleExportContract = (contract: any) => {
  ElMessage.success('合同导出成功')
}

// 批量导出
const handleBatchExport = () => {
  ElMessage.success('批量导出成功')
}

// 下载模板
const handleDownloadTemplate = () => {
  ElMessage.success('模板下载成功')
}

// 上传合同文件
const handleFileUpload = (file: any) => {
  console.log('上传文件:', file)
  contractForm.file = file.name
}

// 查看合同文件
const handleViewFile = () => {
  ElMessage.info('查看合同文件')
}

// 提交合同表单
const handleSubmitContract = async () => {
  if (!contractFormRef.value) return
  
  try {
    await contractFormRef.value.validate()
    
    if (contractDialogType.value === 'add') {
      const newContract = {
        id: `HT${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(contractData.value.length + 1).padStart(3, '0')}`,
        ...contractForm
      }
      contractData.value.push(newContract)
      pagination.total = contractData.value.length
      ElMessage.success('新增成功')
    } else {
      const index = contractData.value.findIndex(item => item.id === contractForm.id)
      if (index !== -1) {
        contractData.value[index] = {
          ...contractData.value[index],
          ...contractForm
        }
        ElMessage.success('编辑成功')
      }
    }
    
    contractDialogVisible.value = false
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
.contract-management-container {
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

.contract-management-card {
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

.contract-detail {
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