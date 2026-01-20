<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 px-4">
    <div class="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 transform transition-all hover:scale-[1.01]">
      <div class="text-center mb-8">
        <h2 class="text-2xl md:text-3xl font-bold text-gray-800">Protected Area</h2>
        <p class="text-gray-500 mt-2">Please enter the access code to continue.</p>
      </div>

      <form @submit.prevent="handleLogin" class="space-y-6">
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <input 
            type="password" 
            id="password" 
            v-model="password"
            class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
            placeholder="Enter password"
            required
            autofocus
          />
        </div>

        <div v-if="error" class="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm flex items-center">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          {{ error }}
        </div>

        <button 
          type="submit" 
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform active:scale-95"
          :class="{ 'opacity-70 cursor-not-allowed': loading }"
          :disabled="loading"
        >
          <span v-if="loading">Verifying...</span>
          <span v-else>Enter Quiz</span>
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { store } from '../store'

const router = useRouter()
const password = ref('')
const error = ref('')
const loading = ref(false)

onMounted(() => {
  store.logout()
})

const handleLogin = async () => {
  error.value = ''
  loading.value = true
  let date = new Date();

  let tahun = date.getFullYear();
  let bulan = String(date.getMonth() + 1).padStart(2, '0'); // 01–12
  let tanggal = String(date.getDate()).padStart(2, '0');   // 01–31

  let generatedPassword = `${tahun}${bulan}${tanggal}`;
  
  // Simulate network delay for effect
  await new Promise(resolve => setTimeout(resolve, 500))

  if (password.value === generatedPassword) { // Simple hardcoded password
    store.login()
    router.push('/')
  } else {
    error.value = 'Incorrect password. Please try again.'
    password.value = ''
  }
  
  loading.value = false
}
</script>
