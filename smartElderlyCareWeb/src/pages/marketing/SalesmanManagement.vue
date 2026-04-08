<template>
  <div class="salesman-management-container">
    <div class="page-header">
      <h2>销售员管理</h2>
    </div>
    
    <el-card class="salesman-management-card">
      <!-- 搜索栏 -->
      <div class="search-section">
        <el-form :inline="true" :model="searchForm" class="search-form">
          <el-form-item label="姓名">
            <el-input v-model="searchForm.name" placeholder="请输入姓名" />
          </el-form-item>
          <el-form-item label="联系电话">
            <el-input v-model="searchForm.phone" placeholder="请输入联系电话" />
          </el-form-item>
          <el-form-item label="销售管理员">
            <el-select v-model="searchForm.isAdmin" placeholder="请选择">
              <el-option label="全部" value="" />
              <el-option label="是" value="true" />
              <el-option label="否" value="false" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-select v-model="searchForm.status" placeholder="请选择状态">
              <el-option label="全部" value="" />
              <el-option label="启用" value="启用" />
              <el-option label="禁用" value="禁用" />
            </el-select>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="handleSearch">搜索</el-button>
            <el-button @click="resetSearch">重置</el-button>
          </el-form-item>
        </el-form>
        <div class="action-buttons">
          <el-button type="primary" @click="handleAddSalesman">
            <el-icon><Plus /></el-icon>
            新增销售员
          </el-button>
          <el-button @click="handleExportSalesman">
            <el-icon><Download /></el-icon>
            导出
          </el-button>
        </div>
      </div>
      
      <!-- 销售员列表 -->
      <el-table :data="salesmanData" style="width: 100%">
        <el-table-column prop="id" label="销售员编号" width="120" />
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="phone" label="联系电话" />
        <el-table-column prop="isAdmin" label="销售管理员" width="120">
          <template #default="scope">
            <el-tag :type="scope.row.isAdmin ? 'success' : 'info'">
              {{ scope.row.isAdmin ? '是' : '否' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="100">
          <template #default="scope">
            <el-tag :type="scope.row.status === '启用' ? 'success' : 'danger'">
              {{ scope.row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="250" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="handleEditSalesman(scope.row)">
              <el-icon><Edit /></el-icon>
              修改
            </el-button>
            <el-button size="small" :type="scope.row.status === '启用' ? 'danger' : 'success'" @click="handleToggleStatus(scope.row)">
              <el-icon>{{ scope.row.status === '启用' ? 'Close' : 'Check' }}</el-icon>
              {{ scope.row.status === '启用' ? '禁用' : '启用' }}
            </el-button>
            <el-button size="small" type="danger" @click="handleDeleteSalesman(scope.row.id)">
              <el-icon><Delete /></el-icon>
              删除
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
    
    <!-- 新增/编辑销售员对话框 -->
    <el-dialog
      v-model="salesmanDialogVisible"
      :title="salesmanDialogType === 'add' ? '新增销售员' : '编辑销售员'"
      width="500px"
    >
      <el-form
        :model="salesmanForm"
        :rules="salesmanRules"
        ref="salesmanFormRef"
        label-width="120px"
      >
        <el-form-item prop="name">
          <el-input v-model="salesmanForm.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item prop="phone">
          <el-input v-model="salesmanForm.phone" placeholder="请输入联系电话" />
        </el-form-item>
        <el-form-item prop="isAdmin">
          <el-radio-group v-model="salesmanForm.isAdmin">
            <el-radio label="true">是</el-radio>
            <el-radio label="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item prop="status">
          <el-select v-model="salesmanForm.status" placeholder="请选择状态">
            <el-option label="启用" value="启用" />
            <el-option label="禁用" value="禁用" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="salesmanDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitSalesman">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Plus, Edit, Delete, Check, Close, Download } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 搜索表单
const searchForm = reactive({
  name: '',
  phone: '',
  isAdmin: '',
  status: ''
})

// 销售员数据
const salesmanData = ref([
  {
    id: 'S20240101001',
    name: '张销售',
    phone: '13800138001',
    isAdmin: true,
    status: '启用'
  },
  {
    id: 'S20240102002',
    name: '李销售',
    phone: '13900139002',
    isAdmin: false,
    status: '启用'
  },
  {
    id: 'S20240103003',
    name: '王销售',
    phone: '13700137003',
    isAdmin: false,
    status: '禁用'
  },
  {
    id: 'S20240104004',
    name: '赵销售',
    phone: '13600136004',
    isAdmin: false,
    status: '启用'
  }
])

// 分页信息
const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 4
})

// 新增/编辑销售员
const salesmanDialogVisible = ref(false)
const salesmanDialogType = ref<'add' | 'edit'>('add')
const salesmanFormRef = ref()

const salesmanForm = reactive({
  id: '',
  name: '',
  phone: '',
  isAdmin: false,
  status: '启用'
})

const salesmanRules = {
  name: [
    { required: true, message: '请输入姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' }
  ],
  status: [
    { required: true, message: '请选择状态', trigger: 'blur' }
  ]
}

// 搜索
const handleSearch = () => {
  console.log('搜索销售员:', searchForm)
}

// 重置搜索
const resetSearch = () => {
  searchForm.name = ''
  searchForm.phone = ''
  searchForm.isAdmin = ''
  searchForm.status = ''
}

// 新增销售员
const handleAddSalesman = () => {
  salesmanDialogType.value = 'add'
  salesmanForm.id = ''
  salesmanForm.name = ''
  salesmanForm.phone = ''
  salesmanForm.isAdmin = false
  salesmanForm.status = '启用'
  salesmanDialogVisible.value = true
}

// 编辑销售员
const handleEditSalesman = (salesman: any) => {
  salesmanDialogType.value = 'edit'
  salesmanForm.id = salesman.id
  salesmanForm.name = salesman.name
  salesmanForm.phone = salesman.phone
  salesmanForm.isAdmin = salesman.isAdmin
  salesmanForm.status = salesman.status
  salesmanDialogVisible.value = true
}

// 切换状态
const handleToggleStatus = (salesman: any) => {
  const newStatus = salesman.status === '启用' ? '禁用' : '启用'
  ElMessageBox.confirm(`确定要${newStatus}该销售员吗？`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'info'
  }).then(() => {
    salesman.status = newStatus
    ElMessage.success(`${newStatus}成功`)
  }).catch(() => {
    // 取消操作
  })
}

// 删除销售员
const handleDeleteSalesman = (id: string) => {
  ElMessageBox.confirm('确定要删除该销售员吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    salesmanData.value = salesmanData.value.filter(item => item.id !== id)
    pagination.total = salesmanData.value.length
    ElMessage.success('删除成功')
  }).catch(() => {
    // 取消删除
  })
}

// 导出销售员
const handleExportSalesman = () => {
  ElMessage.success('导出成功')
}

// 提交销售员表单
const handleSubmitSalesman = async () => {
  if (!salesmanFormRef.value) return
  
  try {
    await salesmanFormRef.value.validate()
    
    if (salesmanDialogType.value === 'add') {
      const newSalesman = {
        id: `S${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(salesmanData.value.length + 1).padStart(3, '0')}`,
        ...salesmanForm
      }
      salesmanData.value.push(newSalesman)
      pagination.total = salesmanData.value.length
      ElMessage.success('新增成功')
    } else {
      const index = salesmanData.value.findIndex(item => item.id === salesmanForm.id)
      if (index !== -1) {
        salesmanData.value[index] = {
          ...salesmanData.value[index],
          ...salesmanForm
        }
        ElMessage.success('编辑成功')
      }
    }
    
    salesmanDialogVisible.value = false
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
.salesman-management-container {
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

.salesman-management-card {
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