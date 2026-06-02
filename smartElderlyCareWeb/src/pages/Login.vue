<template>
  <div class="login-container">
    <div class="login-left">
      <div class="login-left-content">
        <div class="platform-badge">智慧健康养老大数据服务云平台</div>
        <h1 class="system-title">医康养护机构管理系统</h1>
        <p class="system-desc">以长者为中心，覆盖健康管理、生活照料、安全监控、运营管理全场景的智慧养老解决方案</p>
        <div class="feature-list">
          <div class="feature-item">
            <el-icon :size="20"><Monitor /></el-icon>
            <span>管理驾驶舱</span>
          </div>
          <div class="feature-item">
            <el-icon :size="20"><FirstAidKit /></el-icon>
            <span>健康管理</span>
          </div>
          <div class="feature-item">
            <el-icon :size="20"><House /></el-icon>
            <span>生活服务</span>
          </div>
          <div class="feature-item">
            <el-icon :size="20"><Warning /></el-icon>
            <span>安全监控</span>
          </div>
        </div>
      </div>
    </div>
    <div class="login-right">
      <div class="login-form-wrapper">
        <div class="login-header">
          <h2>系统登录</h2>
          <p>欢迎回来，请登录您的账号</p>
        </div>
        <el-form
          :model="loginForm"
          :rules="rules"
          ref="loginFormRef"
          class="login-form"
        >
          <el-form-item prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名"
              :prefix-icon="User"
              size="large"
            />
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              :prefix-icon="Lock"
              show-password
              size="large"
            />
          </el-form-item>
          <el-form-item>
            <div class="login-options">
              <el-checkbox v-model="loginForm.remember">记住密码</el-checkbox>
              <el-link type="primary" :underline="false">忘记密码？</el-link>
            </div>
          </el-form-item>
          <el-form-item>
            <el-button
              type="primary"
              class="login-btn"
              @click="handleLogin"
              :loading="loading"
              size="large"
            >
              登 录
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { User, Lock, Monitor, House, FirstAidKit, Warning } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const loginFormRef = ref()
const loading = ref(false)

const loginForm = reactive({
  username: 'orgpro',
  password: 'qjl2026@orgpro',
  remember: false
})

const rules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  try {
    await loginFormRef.value.validate()
    loading.value = true
    
    setTimeout(() => {
      userStore.login(loginForm.username, loginForm.password)
      loading.value = false
      router.push('/')
    }, 1000)
  } catch (error) {
    console.error('登录验证失败:', error)
  }
}
</script>

<style scoped>
.login-container {
  width: 100vw;
  height: 100vh;
  display: flex;
  overflow: hidden;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #1a3a5c 0%, #0d2137 50%, #0a1929 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-left::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 50%, rgba(64, 158, 255, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgba(103, 194, 58, 0.1) 0%, transparent 40%);
  animation: bgFloat 20s ease-in-out infinite;
}

@keyframes bgFloat {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-2%, -1%); }
}

.login-left-content {
  position: relative;
  z-index: 1;
  padding: 60px;
  max-width: 560px;
}

.platform-badge {
  display: inline-block;
  padding: 6px 16px;
  background: rgba(64, 158, 255, 0.2);
  border: 1px solid rgba(64, 158, 255, 0.3);
  border-radius: 20px;
  color: #409EFF;
  font-size: 13px;
  margin-bottom: 24px;
}

.system-title {
  font-size: 36px;
  font-weight: 700;
  color: #ffffff;
  margin: 0 0 16px 0;
  letter-spacing: 2px;
  line-height: 1.3;
}

.system-desc {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.8;
  margin: 0 0 40px 0;
}

.feature-list {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.06);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
  transition: background 0.3s;
}

.feature-item:hover {
  background: rgba(255, 255, 255, 0.1);
}

.feature-item .el-icon {
  color: #409EFF;
}

.login-right {
  width: 480px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
}

.login-form-wrapper {
  width: 360px;
}

.login-header {
  margin-bottom: 36px;
}

.login-header h2 {
  font-size: 26px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 8px 0;
}

.login-header p {
  font-size: 14px;
  color: #909399;
  margin: 0;
}

.login-form {
  width: 100%;
}

.login-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.login-btn {
  width: 100%;
  height: 44px;
  font-size: 16px;
  letter-spacing: 4px;
}

@media (max-width: 900px) {
  .login-container {
    flex-direction: column;
  }
  
  .login-left {
    padding: 40px 20px;
    min-height: auto;
  }
  
  .login-left-content {
    padding: 20px;
  }
  
  .system-title {
    font-size: 24px;
  }
  
  .login-right {
    width: 100%;
    padding: 40px 20px;
  }
  
  .login-form-wrapper {
    width: 100%;
    max-width: 360px;
  }
}
</style>
