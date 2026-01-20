<template>
  <div class="min-h-screen bg-gray-50 p-8">
    <div class="max-w-4xl mx-auto">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Example Service Integration</h1>
        <router-link 
          to="/" 
          class="text-blue-600 hover:text-blue-800 font-medium"
        >
          &larr; Back to Home
        </router-link>
      </div>

      <div v-if="loading" class="text-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p class="mt-4 text-gray-500">Loading posts...</p>
      </div>

      <div v-else-if="error" class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-sm">
        <p class="font-bold">Error</p>
        <p>{{ error }}</p>
      </div>

      <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div 
          v-for="post in posts" 
          :key="post.id" 
          class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-100"
        >
          <h2 class="text-xl font-semibold text-gray-800 mb-2 line-clamp-2" :title="post.title">
            {{ post.title }}
          </h2>
          <p class="text-gray-600 line-clamp-3">
            {{ post.body }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import exampleService from '../services/exampleService'

const posts = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const response = await exampleService.getPosts()
    posts.value = response.data.slice(0, 9) // Limit to 9 for demo
  } catch (err) {
    error.value = 'Failed to load posts. Please try again later.'
    console.error(err)
  } finally {
    loading.value = false
  }
})
</script>
