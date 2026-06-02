<template>
  <div class="elderly-file-container">
    <div class="page-header">
      <h2>长者档案</h2>
    </div>
    
    <el-card class="elderly-file-card">
      <!-- 标签页切换 -->
      <el-tabs v-model="activeTab" class="file-tabs">
        <!-- 基础档案 -->
        <el-tab-pane label="基础档案" name="basic">
          <!-- 搜索栏 -->
          <div class="search-section">
            <el-form :inline="true" :model="basicSearchForm" class="search-form">
              <el-form-item label="长者姓名/编号">
                <el-input v-model="basicSearchForm.nameOrId" placeholder="请输入姓名或编号" />
              </el-form-item>
              <el-form-item label="证件号码">
                <el-input v-model="basicSearchForm.idCard" placeholder="请输入证件号码" />
              </el-form-item>
              <el-form-item label="联系方式">
                <el-input v-model="basicSearchForm.phone" placeholder="请输入联系方式" />
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleBasicSearch">搜索</el-button>
                <el-button @click="resetBasicSearch">重置</el-button>
              </el-form-item>
            </el-form>
            <div class="action-buttons">
              <el-button type="primary" @click="handleAddBasicFile">
                <el-icon><Plus /></el-icon>
                新增档案
              </el-button>
              <el-button @click="handleImportBasicFile">
                <el-icon><Upload /></el-icon>
                导入
              </el-button>
              <el-button @click="handleExportBasicFile">
                <el-icon><Download /></el-icon>
                导出
              </el-button>
            </div>
          </div>
          
          <!-- 基础档案列表 -->
          <el-table :data="basicFileData" style="width: 100%">
            <el-table-column prop="id" label="长者编号" width="120" />
            <el-table-column prop="name" label="长者姓名" />
            <el-table-column prop="idCard" label="证件号码" width="180" />
            <el-table-column prop="phone" label="联系方式" />
            <el-table-column prop="account" label="用户账号" />
            <el-table-column prop="address" label="现居地址" />
            <el-table-column label="操作" width="250" fixed="right">
              <template #default="scope">
                <el-button size="small" @click="handleViewBasicFile(scope.row)">
                  <el-icon><View /></el-icon>
                  查看
                </el-button>
                <el-button size="small" @click="handleEditBasicFile(scope.row)">
                  <el-icon><Edit /></el-icon>
                  修改
                </el-button>
                <el-button size="small" type="danger" @click="handleDeleteBasicFile(scope.row.id)">
                  <el-icon><Delete /></el-icon>
                  删除
                </el-button>
                <el-button size="small" @click="handleVideoCall(scope.row)">
                  <el-icon><VideoCamera /></el-icon>
                  视频通话
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          
          <!-- 分页 -->
          <div class="pagination">
            <el-pagination
              v-model:current-page="basicPagination.currentPage"
              v-model:page-size="basicPagination.pageSize"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              :total="basicPagination.total"
              @size-change="handleBasicSizeChange"
              @current-change="handleBasicCurrentChange"
            />
          </div>
        </el-tab-pane>
        
        <!-- 政府救助 -->
        <el-tab-pane label="政府救助" name="government">
          <!-- 搜索栏 -->
          <div class="search-section">
            <el-form :inline="true" :model="govSearchForm" class="search-form">
              <el-form-item label="长者姓名">
                <el-input v-model="govSearchForm.name" placeholder="请输入长者姓名" />
              </el-form-item>
              <el-form-item label="联系方式">
                <el-input v-model="govSearchForm.phone" placeholder="请输入联系方式" />
              </el-form-item>
              <el-form-item label="救助类型">
                <el-select v-model="govSearchForm.reliefType" placeholder="请选择救助类型">
                  <el-option label="全部" value="" />
                  <el-option label="低保" value="低保" />
                  <el-option label="特困" value="特困" />
                  <el-option label="优抚" value="优抚" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleGovSearch">搜索</el-button>
                <el-button @click="resetGovSearch">重置</el-button>
              </el-form-item>
            </el-form>
            <div class="action-buttons">
              <el-button type="primary" @click="handleAddGovRelief">
                <el-icon><Plus /></el-icon>
                新增救助记录
              </el-button>
            </div>
          </div>
          
          <!-- 政府救助列表 -->
          <el-table :data="govReliefData" style="width: 100%">
            <el-table-column prop="id" label="救助编号" width="120" />
            <el-table-column prop="elderlyName" label="长者姓名" />
            <el-table-column prop="phone" label="联系方式" />
            <el-table-column prop="region" label="所在地区" />
            <el-table-column prop="reliefType" label="救助类型" />
            <el-table-column prop="alive" label="是否健在" width="100">
              <template #default="scope">
                <el-tag :type="scope.row.alive ? 'success' : 'danger'">
                  {{ scope.row.alive ? '是' : '否' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="200" fixed="right">
              <template #default="scope">
                <el-button size="small" @click="handleViewGovRelief(scope.row)">
                  <el-icon><View /></el-icon>
                  查看
                </el-button>
                <el-button size="small" @click="handleEditGovRelief(scope.row)">
                  <el-icon><Edit /></el-icon>
                  修改
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          
          <!-- 分页 -->
          <div class="pagination">
            <el-pagination
              v-model:current-page="govPagination.currentPage"
              v-model:page-size="govPagination.pageSize"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              :total="govPagination.total"
              @size-change="handleGovSizeChange"
              @current-change="handleGovCurrentChange"
            />
          </div>
        </el-tab-pane>
        
        <!-- 综合档案 -->
        <el-tab-pane label="综合档案" name="comprehensive">
          <!-- 搜索栏 -->
          <div class="search-section">
            <el-form :inline="true" :model="comprehensiveSearchForm" class="search-form">
              <el-form-item label="长者编号/姓名">
                <el-input v-model="comprehensiveSearchForm.idOrName" placeholder="请输入编号或姓名" />
              </el-form-item>
              <el-form-item label="所属机构">
                <el-input v-model="comprehensiveSearchForm.organization" placeholder="请输入所属机构" />
              </el-form-item>
              <el-form-item label="救助类型">
                <el-select v-model="comprehensiveSearchForm.reliefType" placeholder="请选择救助类型">
                  <el-option label="全部" value="" />
                  <el-option label="低保" value="低保" />
                  <el-option label="特困" value="特困" />
                  <el-option label="优抚" value="优抚" />
                </el-select>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleComprehensiveSearch">搜索</el-button>
                <el-button @click="resetComprehensiveSearch">重置</el-button>
              </el-form-item>
            </el-form>
          </div>
          
          <!-- 综合档案列表 -->
          <el-table :data="comprehensiveFileData" style="width: 100%">
            <el-table-column prop="id" label="长者编号" width="120" />
            <el-table-column prop="name" label="长者姓名" />
            <el-table-column prop="organization" label="所属机构" />
            <el-table-column prop="region" label="所在地区" />
            <el-table-column prop="phone" label="联系方式" />
            <el-table-column prop="reliefType" label="救助类型" />
            <el-table-column label="操作" width="200" fixed="right">
              <template #default="scope">
                <el-button size="small" @click="handleViewComprehensiveFile(scope.row)">
                  <el-icon><View /></el-icon>
                  查看详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>
          
          <!-- 分页 -->
          <div class="pagination">
            <el-pagination
              v-model:current-page="comprehensivePagination.currentPage"
              v-model:page-size="comprehensivePagination.pageSize"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              :total="comprehensivePagination.total"
              @size-change="handleComprehensiveSizeChange"
              @current-change="handleComprehensiveCurrentChange"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
    
    <!-- 新增/编辑基础档案对话框 -->
    <el-dialog
      v-model="basicFileDialogVisible"
      :title="basicFileDialogType === 'add' ? '新增基础档案' : '编辑基础档案'"
      width="700px"
    >
      <el-form
        :model="basicFileForm"
        :rules="basicFileRules"
        ref="basicFileFormRef"
        label-width="120px"
      >
        <el-form-item prop="name">
          <el-input v-model="basicFileForm.name" placeholder="请输入长者姓名" />
        </el-form-item>
        <el-form-item prop="idCard">
          <el-input v-model="basicFileForm.idCard" placeholder="请输入证件号码" />
        </el-form-item>
        <el-form-item prop="phone">
          <el-input v-model="basicFileForm.phone" placeholder="请输入联系方式" />
        </el-form-item>
        <el-form-item prop="account">
          <el-input v-model="basicFileForm.account" placeholder="请输入用户账号" />
        </el-form-item>
        <el-form-item prop="reliefType">
          <el-select v-model="basicFileForm.reliefType" placeholder="请选择政府救助类型">
            <el-option label="无" value="无" />
            <el-option label="低保" value="低保" />
            <el-option label="特困" value="特困" />
            <el-option label="优抚" value="优抚" />
          </el-select>
        </el-form-item>
        <el-form-item prop="address">
          <el-input v-model="basicFileForm.address" placeholder="请输入现居地址" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="basicFileDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitBasicFile">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 新增/编辑政府救助对话框 -->
    <el-dialog
      v-model="govReliefDialogVisible"
      :title="govReliefDialogType === 'add' ? '新增救助记录' : '编辑救助记录'"
      width="700px"
    >
      <el-form
        :model="govReliefForm"
        :rules="govReliefRules"
        ref="govReliefFormRef"
        label-width="120px"
      >
        <el-form-item prop="elderlyName">
          <el-input v-model="govReliefForm.elderlyName" placeholder="请输入长者姓名" />
        </el-form-item>
        <el-form-item prop="phone">
          <el-input v-model="govReliefForm.phone" placeholder="请输入联系方式" />
        </el-form-item>
        <el-form-item prop="region">
          <el-input v-model="govReliefForm.region" placeholder="请输入所在地区" />
        </el-form-item>
        <el-form-item prop="reliefType">
          <el-select v-model="govReliefForm.reliefType" placeholder="请选择救助类型">
            <el-option label="低保" value="低保" />
            <el-option label="特困" value="特困" />
            <el-option label="优抚" value="优抚" />
          </el-select>
        </el-form-item>
        <el-form-item prop="alive">
          <el-radio-group v-model="govReliefForm.alive">
            <el-radio label="true">是</el-radio>
            <el-radio label="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="govReliefDialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmitGovRelief">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 档案详情对话框 -->
    <el-dialog
      v-model="fileDetailVisible"
      :title="selectedFile ? `档案详情` : '档案详情'"
      width="800px"
    >
      <div v-if="selectedFile" class="file-detail">
        <el-form label-width="150px">
          <el-form-item label="长者编号">
            <span>{{ selectedFile.id }}</span>
          </el-form-item>
          <el-form-item label="长者姓名">
            <span>{{ selectedFile.name || selectedFile.elderlyName }}</span>
          </el-form-item>
          <el-form-item label="证件号码">
            <span>{{ selectedFile.idCard || '-' }}</span>
          </el-form-item>
          <el-form-item label="联系方式">
            <span>{{ selectedFile.phone }}</span>
          </el-form-item>
          <el-form-item label="用户账号">
            <span>{{ selectedFile.account || '-' }}</span>
          </el-form-item>
          <el-form-item label="所在地区">
            <span>{{ selectedFile.region || '-' }}</span>
          </el-form-item>
          <el-form-item label="现居地址">
            <span>{{ selectedFile.address || '-' }}</span>
          </el-form-item>
          <el-form-item label="救助类型">
            <span>{{ selectedFile.reliefType || '-' }}</span>
          </el-form-item>
          <el-form-item label="是否健在">
            <span>{{ selectedFile.alive ? '是' : '否' }}</span>
          </el-form-item>
        </el-form>
        <div v-if="activeTab === 'comprehensive'" class="comprehensive-details">
          <h3>健康档案</h3>
          <el-form label-width="150px">
            <el-form-item label="健康状况">
              <span>{{ selectedFile.healthStatus || '良好' }}</span>
            </el-form-item>
            <el-form-item label="慢性病">
              <span>{{ selectedFile.chronicDiseases || '无' }}</span>
            </el-form-item>
          </el-form>
          <h3>服务档案</h3>
          <el-form label-width="150px">
            <el-form-item label="服务类型">
              <span>{{ selectedFile.serviceType || '养老服务' }}</span>
            </el-form-item>
            <el-form-item label="服务开始日期">
              <span>{{ selectedFile.serviceStartDate || '-' }}</span>
            </el-form-item>
          </el-form>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="fileDetailVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { Plus, Edit, Delete, View, Upload, Download, VideoCamera } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

// 活跃标签
const activeTab = ref('basic')

// 基础档案
const basicSearchForm = reactive({
  nameOrId: '',
  idCard: '',
  phone: ''
})

const basicFileData = ref([
  {
    id: 'E20240101001',
    name: '张爷爷',
    idCard: '110101194001011234',
    phone: '13800138001',
    account: 'zhangye',
    reliefType: '无',
    address: '北京市朝阳区'
  },
  {
    id: 'E20240102002',
    name: '李奶奶',
    idCard: '110101194502025678',
    phone: '13900139002',
    account: 'linei',
    reliefType: '低保',
    address: '北京市海淀区'
  }
])

const basicPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 2
})

const basicFileDialogVisible = ref(false)
const basicFileDialogType = ref<'add' | 'edit'>('add')
const basicFileFormRef = ref()

const basicFileForm = reactive({
  id: '',
  name: '',
  idCard: '',
  phone: '',
  account: '',
  reliefType: '无',
  address: ''
})

const basicFileRules = {
  name: [
    { required: true, message: '请输入长者姓名', trigger: 'blur' }
  ],
  idCard: [
    { required: true, message: '请输入证件号码', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系方式', trigger: 'blur' }
  ]
}

// 政府救助
const govSearchForm = reactive({
  name: '',
  phone: '',
  reliefType: ''
})

const govReliefData = ref([
  {
    id: 'GR20240101001',
    elderlyName: '李奶奶',
    phone: '13900139002',
    region: '北京市海淀区',
    reliefType: '低保',
    alive: true
  },
  {
    id: 'GR20240102002',
    elderlyName: '王爷爷',
    phone: '13700137003',
    region: '北京市西城区',
    reliefType: '特困',
    alive: true
  }
])

const govPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 2
})

const govReliefDialogVisible = ref(false)
const govReliefDialogType = ref<'add' | 'edit'>('add')
const govReliefFormRef = ref()

const govReliefForm = reactive({
  id: '',
  elderlyName: '',
  phone: '',
  region: '',
  reliefType: '',
  alive: true
})

const govReliefRules = {
  elderlyName: [
    { required: true, message: '请输入长者姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系方式', trigger: 'blur' }
  ],
  reliefType: [
    { required: true, message: '请选择救助类型', trigger: 'blur' }
  ]
}

// 综合档案
const comprehensiveSearchForm = reactive({
  idOrName: '',
  organization: '',
  reliefType: ''
})

const comprehensiveFileData = ref([
  {
    id: 'E20240101001',
    name: '张爷爷',
    organization: '阳光养老院',
    region: '北京市朝阳区',
    phone: '13800138001',
    reliefType: '无',
    healthStatus: '良好',
    chronicDiseases: '无',
    serviceType: '养老服务',
    serviceStartDate: '2024-01-01'
  },
  {
    id: 'E20240102002',
    name: '李奶奶',
    organization: '阳光养老院',
    region: '北京市海淀区',
    phone: '13900139002',
    reliefType: '低保',
    healthStatus: '一般',
    chronicDiseases: '高血压',
    serviceType: '养老服务',
    serviceStartDate: '2024-01-02'
  }
])

const comprehensivePagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 2
})

// 档案详情
const fileDetailVisible = ref(false)
const selectedFile = ref<any>(null)

// 基础档案操作
const handleBasicSearch = () => {
  console.log('搜索基础档案:', basicSearchForm)
}

const resetBasicSearch = () => {
  basicSearchForm.nameOrId = ''
  basicSearchForm.idCard = ''
  basicSearchForm.phone = ''
}

const handleAddBasicFile = () => {
  basicFileDialogType.value = 'add'
  basicFileForm.id = ''
  basicFileForm.name = ''
  basicFileForm.idCard = ''
  basicFileForm.phone = ''
  basicFileForm.account = ''
  basicFileForm.reliefType = '无'
  basicFileForm.address = ''
  basicFileDialogVisible.value = true
}

const handleEditBasicFile = (file: any) => {
  basicFileDialogType.value = 'edit'
  basicFileForm.id = file.id
  basicFileForm.name = file.name
  basicFileForm.idCard = file.idCard
  basicFileForm.phone = file.phone
  basicFileForm.account = file.account
  basicFileForm.reliefType = file.reliefType
  basicFileForm.address = file.address
  basicFileDialogVisible.value = true
}

const handleViewBasicFile = (file: any) => {
  selectedFile.value = file
  fileDetailVisible.value = true
}

const handleDeleteBasicFile = (id: string) => {
  ElMessageBox.confirm('确定要删除该档案吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    basicFileData.value = basicFileData.value.filter(item => item.id !== id)
    basicPagination.total = basicFileData.value.length
    ElMessage.success('删除成功')
  }).catch(() => {
    // 取消删除
  })
}

const handleImportBasicFile = () => {
  ElMessage.success('导入成功')
}

const handleExportBasicFile = () => {
  ElMessage.success('导出成功')
}

const handleVideoCall = (file: any) => {
  ElMessage.info('发起视频通话')
}

const handleSubmitBasicFile = async () => {
  if (!basicFileFormRef.value) return
  
  try {
    await basicFileFormRef.value.validate()
    
    if (basicFileDialogType.value === 'add') {
      const newFile = {
        id: `E${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(basicFileData.value.length + 1).padStart(3, '0')}`,
        ...basicFileForm
      }
      basicFileData.value.push(newFile)
      basicPagination.total = basicFileData.value.length
      ElMessage.success('新增成功')
    } else {
      const index = basicFileData.value.findIndex(item => item.id === basicFileForm.id)
      if (index !== -1) {
        basicFileData.value[index] = {
          ...basicFileData.value[index],
          ...basicFileForm
        }
        ElMessage.success('编辑成功')
      }
    }
    
    basicFileDialogVisible.value = false
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 政府救助操作
const handleGovSearch = () => {
  console.log('搜索政府救助:', govSearchForm)
}

const resetGovSearch = () => {
  govSearchForm.name = ''
  govSearchForm.phone = ''
  govSearchForm.reliefType = ''
}

const handleAddGovRelief = () => {
  govReliefDialogType.value = 'add'
  govReliefForm.id = ''
  govReliefForm.elderlyName = ''
  govReliefForm.phone = ''
  govReliefForm.region = ''
  govReliefForm.reliefType = ''
  govReliefForm.alive = true
  govReliefDialogVisible.value = true
}

const handleEditGovRelief = (relief: any) => {
  govReliefDialogType.value = 'edit'
  govReliefForm.id = relief.id
  govReliefForm.elderlyName = relief.elderlyName
  govReliefForm.phone = relief.phone
  govReliefForm.region = relief.region
  govReliefForm.reliefType = relief.reliefType
  govReliefForm.alive = relief.alive
  govReliefDialogVisible.value = true
}

const handleViewGovRelief = (relief: any) => {
  selectedFile.value = relief
  fileDetailVisible.value = true
}

const handleSubmitGovRelief = async () => {
  if (!govReliefFormRef.value) return
  
  try {
    await govReliefFormRef.value.validate()
    
    if (govReliefDialogType.value === 'add') {
      const newRelief = {
        id: `GR${new Date().getFullYear()}${String(new Date().getMonth() + 1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}${String(govReliefData.value.length + 1).padStart(3, '0')}`,
        ...govReliefForm
      }
      govReliefData.value.push(newRelief)
      govPagination.total = govReliefData.value.length
      ElMessage.success('新增成功')
    } else {
      const index = govReliefData.value.findIndex(item => item.id === govReliefForm.id)
      if (index !== -1) {
        govReliefData.value[index] = {
          ...govReliefData.value[index],
          ...govReliefForm
        }
        ElMessage.success('编辑成功')
      }
    }
    
    govReliefDialogVisible.value = false
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 综合档案操作
const handleComprehensiveSearch = () => {
  console.log('搜索综合档案:', comprehensiveSearchForm)
}

const resetComprehensiveSearch = () => {
  comprehensiveSearchForm.idOrName = ''
  comprehensiveSearchForm.organization = ''
  comprehensiveSearchForm.reliefType = ''
}

const handleViewComprehensiveFile = (file: any) => {
  selectedFile.value = file
  fileDetailVisible.value = true
}

// 分页处理
const handleBasicSizeChange = (size: number) => {
  basicPagination.pageSize = size
}

const handleBasicCurrentChange = (current: number) => {
  basicPagination.currentPage = current
}

const handleGovSizeChange = (size: number) => {
  govPagination.pageSize = size
}

const handleGovCurrentChange = (current: number) => {
  govPagination.currentPage = current
}

const handleComprehensiveSizeChange = (size: number) => {
  comprehensivePagination.pageSize = size
}

const handleComprehensiveCurrentChange = (current: number) => {
  comprehensivePagination.currentPage = current
}
</script>

<style scoped>
.elderly-file-container {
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

.elderly-file-card {
  margin-bottom: 20px;
}

.file-tabs {
  margin-top: 20px;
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

.file-detail {
  padding: 10px 0;
}

.comprehensive-details {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #e4e7ed;
}

.comprehensive-details h3 {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 16px 0;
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