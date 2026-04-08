import { defineStore } from 'pinia'

interface UserState {
  token: string
  userInfo: {
    id: string
    username: string
    avatar: string
    roles: string[]
  }
  permissions: string[]
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: localStorage.getItem('token') || '',
    userInfo: {
      id: '',
      username: '',
      avatar: '',
      roles: []
    },
    permissions: []
  }),
  getters: {
    isLoggedIn: (state) => !!state.token
  },
  actions: {
    login(username: string, password: string) {
      // 模拟登录
      this.token = 'mock-token'
      this.userInfo = {
        id: '1',
        username: username,
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
        roles: ['admin']
      }
      this.permissions = ['user:list', 'user:add', 'user:edit', 'user:delete', 'role:list', 'role:add', 'role:edit', 'role:delete', 'setting:edit']
      localStorage.setItem('token', this.token)
    },
    logout() {
      this.token = ''
      this.userInfo = {
        id: '',
        username: '',
        avatar: '',
        roles: []
      }
      this.permissions = []
      localStorage.removeItem('token')
    }
  }
})