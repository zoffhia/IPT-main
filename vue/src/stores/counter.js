import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})

export const useUserStore = defineStore('user', {
  state: () => ({
    email: '',
    password: '',
    fullName: '',
    isRememberMe: false
  }),
  actions: {
    setUser({ email, password, fullName, isRememberMe }) {
      this.email = email
      this.password = password
      this.fullName = fullName
      this.isRememberMe = isRememberMe
    }
  }
})

