<template>
  <div class="role-container">
    <div class="page-header">
      <h2>角色管理</h2>
      <el-button type="primary" @click="handleAddRole">
        <el-icon><Plus /></el-icon>
        新增角色
      </el-button>
    </div>
    
    <!-- 角色列表 -->
    <el-card class="role-list-card">
      <el-table :data="rolesData" style="width: 100%">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="角色名称" />
        <el-table-column prop="description" label="角色描述" />
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="scope">
            <el-button size="small" @click="handleEditRole(scope.row)">
              <el-icon><Edit /></el-icon>
              编辑
            </el-button>
            <el-button size="small" type="primary" @click="handlePermission(scope.row)">
              <el-icon><Key /></el-icon>
              权限
            </el-button>
            <el-button size="small" type="danger" @click="handleDeleteRole(scope.row.id)">
              <el-icon><Delete /></el-icon>
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>
    
    <!-- 新增/编辑角色对话框 -->
    <el-dialog
      v-model="dialogVisible"
      :title="dialogType === 'add' ? '新增角色' : '编辑角色'"
      width="500px"
    >
      <el-form
        :model="roleForm"
        :rules="roleRules"
        ref="roleFormRef"
        label-width="100px"
      >
        <el-form-item prop="name">
          <el-input v-model="roleForm.name" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item prop="description">
          <el-input
            v-model="roleForm.description"
            type="textarea"
            placeholder="请输入角色描述"
            :rows="3"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSubmit">确定</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 权限配置对话框 -->
    <el-dialog
      v-model="permissionVisible"
      title="权限配置"
      width="600px"
    >
      <el-tree
        :data="permissionTree"
        show-checkbox
        node-key="id"
        :default-expand-all="true"
        v-model:checkedKeys="checkedPermissions"
      />
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="permissionVisible = false">取消</el-button>
          <el-button type="primary" @click="handleSavePermission">保存</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { Plus, Edit, Delete, Key } from '@element-plus/icons-vue'
import { ElMessageBox, ElMessage } from 'element-plus'

// 角色数据
const rolesData = ref([
  {
    id: 1,
    name: '管理员',
    description: '拥有所有权限',
    createTime: '2024-01-01 10:00:00'
  },
  {
    id: 2,
    name: '普通用户',
    description: '拥有基础权限',
    createTime: '2024-01-02 11:00:00'
  }
])

// 对话框状态
const dialogVisible = ref(false)
const dialogType = ref<'add' | 'edit'>('add')
const roleFormRef = ref()

// 角色表单
const roleForm = reactive({
  id: '',
  name: '',
  description: ''
})

// 表单验证规则
const roleRules = {
  name: [
    { required: true, message: '请输入角色名称', trigger: 'blur' }
  ]
}

// 权限配置
const permissionVisible = ref(false)
const currentRole = ref<any>(null)
const checkedPermissions = ref<string[]>([])

// 权限树数据
const permissionTree = ref([
  {
    id: 'user',
    label: '用户管理',
    children: [
      { id: 'user:list', label: '查看用户列表' },
      { id: 'user:add', label: '新增用户' },
      { id: 'user:edit', label: '编辑用户' },
      { id: 'user:delete', label: '删除用户' }
    ]
  },
  {
    id: 'role',
    label: '角色管理',
    children: [
      { id: 'role:list', label: '查看角色列表' },
      { id: 'role:add', label: '新增角色' },
      { id: 'role:edit', label: '编辑角色' },
      { id: 'role:delete', label: '删除角色' },
      { id: 'role:permission', label: '配置权限' }
    ]
  },
  {
    id: 'setting',
    label: '系统设置',
    children: [
      { id: 'setting:edit', label: '编辑系统设置' }
    ]
  }
])

// 新增角色
const handleAddRole = () => {
  dialogType.value = 'add'
  roleForm.id = ''
  roleForm.name = ''
  roleForm.description = ''
  dialogVisible.value = true
}

// 编辑角色
const handleEditRole = (role: any) => {
  dialogType.value = 'edit'
  roleForm.id = role.id
  roleForm.name = role.name
  roleForm.description = role.description
  dialogVisible.value = true
}

// 删除角色
const handleDeleteRole = (id: number) => {
  ElMessageBox.confirm('确定要删除该角色吗？', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    // 模拟删除
    rolesData.value = rolesData.value.filter(role => role.id !== id)
    ElMessage.success('删除成功')
  }).catch(() => {
    // 取消删除
  })
}

// 配置权限
const handlePermission = (role: any) => {
  currentRole.value = role
  // 模拟权限数据
  checkedPermissions.value = role.id === 1 ? ['user', 'user:list', 'user:add', 'user:edit', 'user:delete', 'role', 'role:list', 'role:add', 'role:edit', 'role:delete', 'role:permission', 'setting', 'setting:edit'] : ['user:list']
  permissionVisible.value = true
}

// 提交表单
const handleSubmit = async () => {
  if (!roleFormRef.value) return
  
  try {
    await roleFormRef.value.validate()
    
    if (dialogType.value === 'add') {
      // 模拟新增
      const newRole = {
        id: rolesData.value.length + 1,
        ...roleForm,
        createTime: new Date().toLocaleString('zh-CN')
      }
      rolesData.value.push(newRole)
      ElMessage.success('新增成功')
    } else {
      // 模拟编辑
      const index = rolesData.value.findIndex(role => role.id === roleForm.id)
      if (index !== -1) {
        rolesData.value[index] = {
          ...rolesData.value[index],
          ...roleForm
        }
        ElMessage.success('编辑成功')
      }
    }
    
    dialogVisible.value = false
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}

// 保存权限
const handleSavePermission = () => {
  // 模拟保存
  ElMessage.success('权限配置保存成功')
  permissionVisible.value = false
}

onMounted(() => {
  // 初始化数据
})
</script>

<style scoped>
.role-container {
  width: 100%;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.page-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin: 0;
}

.role-list-card {
  margin-bottom: 20px;
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}
</style>