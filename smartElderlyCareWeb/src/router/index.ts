import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import Layout from '@/layouts/Layout.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/Login.vue'),
    meta: { hidden: true }
  },
  {
    path: '/',
    name: 'Layout',
    component: Layout,
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/pages/Home.vue'),
        meta: { title: '首页', icon: 'House' }
      },
      {
        path: 'user',
        name: 'User',
        component: () => import('@/pages/User.vue'),
        meta: { title: '用户管理', icon: 'User' }
      },
      {
        path: 'role',
        name: 'Role',
        component: () => import('@/pages/Role.vue'),
        meta: { title: '角色管理', icon: 'Key' }
      },
      {
        path: 'setting',
        name: 'Setting',
        component: () => import('@/pages/Setting.vue'),
        meta: { title: '系统设置', icon: 'Setting' }
      },
      {
        path: 'marketing',
        name: 'Marketing',
        meta: { title: '营销管理', icon: 'TrendCharts' },
        children: [
          {
            path: 'sales-follow-up',
            name: 'SalesFollowUp',
            component: () => import('@/pages/marketing/SalesFollowUp.vue'),
            meta: { title: '销售跟进', icon: 'Timer' }
          },
          {
            path: 'room-status',
            name: 'RoomStatus',
            component: () => import('@/pages/marketing/RoomStatus.vue'),
            meta: { title: '房态全景', icon: 'Grid' }
          },
          {
            path: 'customer-management',
            name: 'CustomerManagement',
            component: () => import('@/pages/marketing/CustomerManagement.vue'),
            meta: { title: '客户管理', icon: 'UserFilled' }
          },
          {
            path: 'contract-management',
            name: 'ContractManagement',
            component: () => import('@/pages/marketing/ContractManagement.vue'),
            meta: { title: '合同管理', icon: 'Document' }
          },
          {
            path: 'public-sea-customer',
            name: 'PublicSeaCustomer',
            component: () => import('@/pages/marketing/PublicSeaCustomer.vue'),
            meta: { title: '公海客户', icon: 'Global' }
          },
          {
            path: 'payment-management',
            name: 'PaymentManagement',
            component: () => import('@/pages/marketing/PaymentManagement.vue'),
            meta: { title: '回款管理', icon: 'Money' }
          },
          {
            path: 'sales-report',
            name: 'SalesReport',
            component: () => import('@/pages/marketing/SalesReport.vue'),
            meta: { title: '销售报表', icon: 'DataAnalysis' }
          },
          {
            path: 'elderly-file',
            name: 'ElderlyFile',
            component: () => import('@/pages/marketing/ElderlyFile.vue'),
            meta: { title: '长者档案', icon: 'Document' }
          },
          {
            path: 'salesman-management',
            name: 'SalesmanManagement',
            component: () => import('@/pages/marketing/SalesmanManagement.vue'),
            meta: { title: '销售员管理', icon: 'User' }
          }
        ]
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router