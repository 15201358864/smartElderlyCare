<template>
  <div class="setting-container">
    <div class="page-header">
      <h2>系统设置</h2>
    </div>
    
    <el-card class="setting-card">
      <el-tabs v-model="activeTab">
        <!-- 基本配置 -->
        <el-tab-pane label="基本配置" name="basic">
          <el-form
            :model="basicForm"
            :rules="basicRules"
            ref="basicFormRef"
            label-width="120px"
          >
            <el-form-item label="系统名称">
              <el-input v-model="basicForm.systemName" placeholder="请输入系统名称" />
            </el-form-item>
            <el-form-item label="系统Logo">
              <el-upload
                class="avatar-uploader"
                action="#"
                :show-file-list="false"
                :on-change="handleLogoUpload"
              >
                <img v-if="basicForm.logo" :src="basicForm.logo" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
              </el-upload>
            </el-form-item>
            <el-form-item label="版权信息">
              <el-input
                v-model="basicForm.copyright"
                type="textarea"
                placeholder="请输入版权信息"
                :rows="3"
              />
            </el-form-item>
            <el-form-item label="联系邮箱">
              <el-input v-model="basicForm.contactEmail" placeholder="请输入联系邮箱" />
            </el-form-item>
            <el-form-item label="联系电话">
              <el-input v-model="basicForm.contactPhone" placeholder="请输入联系电话" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveBasic">保存</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        
        <!-- 主题设置 -->
        <el-tab-pane label="主题设置" name="theme">
          <el-form :model="themeForm" label-width="120px">
            <el-form-item label="主题色">
              <el-color-picker v-model="themeForm.primaryColor" show-alpha />
            </el-form-item>
            <el-form-item label="布局模式">
              <el-radio-group v-model="themeForm.layoutMode">
                <el-radio label="vertical">垂直布局</el-radio>
                <el-radio label="horizontal">水平布局</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="菜单风格">
              <el-radio-group v-model="themeForm.menuStyle">
                <el-radio label="light">浅色菜单</el-radio>
                <el-radio label="dark">深色菜单</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="顶部栏风格">
              <el-radio-group v-model="themeForm.headerStyle">
                <el-radio label="light">浅色顶部栏</el-radio>
                <el-radio label="dark">深色顶部栏</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveTheme">保存</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        
        <!-- 日志管理 -->
        <el-tab-pane label="日志管理" name="log">
          <div class="log-search">
            <el-input
              v-model="logSearch"
              placeholder="搜索日志"
              prefix-icon="Search"
              style="width: 300px"
            />
            <el-button type="primary" @click="handleSearchLog">搜索</el-button>
            <el-button @click="handleExportLog">导出</el-button>
          </div>
          <el-table :data="logData" style="width: 100%" class="log-table">
            <el-table-column prop="id" label="ID" width="80" />
            <el-table-column prop="user" label="操作人" />
            <el-table-column prop="action" label="操作" />
            <el-table-column prop="ip" label="IP地址" width="150" />
            <el-table-column prop="time" label="操作时间" width="180" />
            <el-table-column prop="details" label="操作详情" />
          </el-table>
          <div class="pagination">
            <el-pagination
              v-model:current-page="logPagination.currentPage"
              v-model:page-size="logPagination.pageSize"
              :page-sizes="[10, 20, 50, 100]"
              layout="total, sizes, prev, pager, next, jumper"
              :total="logPagination.total"
              @size-change="handleLogSizeChange"
              @current-change="handleLogCurrentChange"
            />
          </div>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Plus, Search } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

// 激活的标签
const activeTab = ref('basic')

// 基本配置表单
const basicFormRef = ref()
const basicForm = reactive({
  systemName: 'Vue 3 Admin',
  logo: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20admin%20dashboard%20logo%20blue%20color&image_size=square',
  copyright: '© 2024 Vue 3 Admin. All rights reserved.',
  contactEmail: 'admin@example.com',
  contactPhone: '13800138000'
})

const basicRules = {
  systemName: [
    { required: true, message: '请输入系统名称', trigger: 'blur' }
  ],
  contactEmail: [
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ]
}

// 主题设置表单
const themeForm = reactive({
  primaryColor: '#409EFF',
  layoutMode: 'vertical',
  menuStyle: 'dark',
  headerStyle: 'light'
})

// 日志管理
const logSearch = ref('')
const logData = ref([
  {
    id: 1,
    user: 'admin',
    action: '登录系统',
    ip: '127.0.0.1',
    time: '2024-01-01 10:00:00',
    details: '用户 admin 登录系统'
  },
  {
    id: 2,
    user: 'admin',
    action: '新增用户',
    ip: '127.0.0.1',
    time: '2024-01-01 10:30:00',
    details: '新增用户 user1'
  },
  {
    id: 3,
    user: 'admin',
    action: '编辑角色',
    ip: '127.0.0.1',
    time: '2024-01-01 11:00:00',
    details: '编辑角色 普通用户'
  }
])

const logPagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 3
})

// 处理Logo上传
const handleLogoUpload = (file: any) => {
  // 模拟上传
  basicForm.logo = URL.createObjectURL(file.raw)
}

// 保存基本配置
const handleSaveBasic = async () => {
  if (!basicFormRef.value) return
  
  try {
    await basicFormRef.value.validate()
    // 模拟保存
    ElMessage.success('基本配置保存成功')
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 保存主题设置
const handleSaveTheme = () => {
  // 模拟保存
  ElMessage.success('主题设置保存成功')
}

// 搜索日志
const handleSearchLog = () => {
  // 模拟搜索
  console.log('搜索日志:', logSearch.value)
}

// 导出日志
const handleExportLog = () => {
  // 模拟导出
  ElMessage.success('日志导出成功')
}

// 日志分页处理
const handleLogSizeChange = (size: number) => {
  logPagination.pageSize = size
}

const handleLogCurrentChange = (current: number) => {
  logPagination.currentPage = current
}

onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
.setting-container {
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

.setting-card {
  margin-bottom: 20px;
}

.avatar-uploader {
  display: block;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 4px;
  object-fit: cover;
}

.avatar-uploader-icon {
  width: 120px;
  height: 120px;
  border: 1px dashed #d9d9d9;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: #999;
  cursor: pointer;
  transition: all 0.3s;
}

.avatar-uploader-icon:hover {
  border-color: #409EFF;
}

.log-search {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  align-items: center;
}

.log-table {
  margin-bottom: 20px;
}

.pagination {
  display: flex;
  justify-content: flex-end;
}
</style>