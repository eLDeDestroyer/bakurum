import { reactive } from 'vue'

export const store = reactive({
  state: {
    isAuthenticated: false
  },
  login() {
    this.state.isAuthenticated = true
  },
  logout() {
    this.state.isAuthenticated = false
  }
})
